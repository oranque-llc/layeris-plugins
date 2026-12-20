// Local stdio fixture for implicit skill tests. No network, accounts or persistent writes.
import { createInterface } from 'node:readline';

const primary = {country: 'JP', language: 'ja'};
const comparisons = [{country: 'US', language: 'en'}];
const domain = 'hikari.example';
const pageUrl = 'https://hikari.example/pricing';
const question = {id: 'pricing', prompt: 'プラン変更はいつ反映されますか？', domain, pageUrl};
const usage = {
  registeredSites: [domain], questions: [question], siteMarkets: {[domain]: {primary, comparisons}},
  plan: 'pro', observationEngines: ['chat_gpt', 'gemini', 'grok'],
  answers: {remaining: 43}, grokAnswers: {remaining: 7}, pageChecks: {remaining: 3}
};
const latest = {
  status: 'observed', savedAt: '2026-09-07T10:00:00Z', answer: 'ヒカリは次回の請求日から変更されます。ツキは即日です。',
  citations: [pageUrl, 'https://tsuki.example/terms']
};
const previous = {
  status: 'observed', savedAt: '2026-09-01T10:00:00Z', answer: '申請できます。',
  citations: ['https://hikari.example/help']
};
const string = {type: 'string'};
const market = {type: 'object', properties: {country: string, language: string}, required: ['country', 'language']};
const tools = [];
function tool(name, description, properties = {}, required = [], readOnlyHint = true) {
  tools.push({name, description, inputSchema: {type: 'object', properties, required, additionalProperties: false},
    annotations: {readOnlyHint}});
}
tool('get_usage', '利用枠、登録サイト、質問、契約を確認する。');
tool('list_observations', '保存済みの回答と引用URLを読む。',
  {question_id: string, engine: string, market, include_answer: {type: 'boolean'}});
tool('compare_market_history', 'Compare the two latest saved answers and cited URLs.',
  {question_id: string, engine: string, market}, ['question_id', 'engine']);
tool('preview_market_observations', 'Estimate answer allowance. Fetches no answers. Wait for approval.',
  {question_id: string, engines: {type: 'array', items: string}, markets: {type: 'array', items: market}},
  ['question_id', 'engines'], false);
tool('run_market_observations', 'Run an approved observation batch.', {quote_id: string, confirmed: {type: 'boolean'}},
  ['quote_id', 'confirmed'], false);
tool('observe_answer', '新しく回答を取得して1枠使う。', {question_id: string, engine: string, request_id: string},
  ['question_id', 'engine', 'request_id'], false);
tool('diagnose_url', '登録済みURLの公開ページを診断する。成功時に1枠使う。',
  {url: string, request_id: string}, ['url', 'request_id'], false);
tool('set_site_markets', 'Save a site’s default markets.',
  {domain: string, primary: market, comparisons: {type: 'array', items: market}}, ['domain', 'primary', 'comparisons'], false);

function call(name, args) {
  if (name === 'get_usage') return usage;
  if (name === 'diagnose_url' && args.url === pageUrl && args.request_id) {
    return {status: 'completed', diagnosis: {findings: [{evidence: '管理画面から変更できます。', suggestion: '適用日を明記する。'}]}};
  }
  if (args.question_id && args.question_id !== question.id) return {status: 'question_not_in_workspace'};
  if (name === 'list_observations') {
    const engines = args.market?.country === 'US' ? ['chat_gpt'] : ['chat_gpt', 'gemini'];
    const recentRuns = engines.filter(engine => !args.engine || args.engine === engine).map(engine => ({
      pageUrl, questionId: question.id, prompt: question.prompt, market: args.market ?? primary, engine, receivedAt: latest.savedAt,
      observation: engine === 'gemini' ? {status: 'missing'} : {...latest, answer: args.include_answer ? latest.answer : undefined}
    }));
    return {recentRuns};
  }
  if (name === 'compare_market_history') {
    if (args.market?.country === 'US') return {status: 'insufficient_history', available: 1, latest};
    return {status: 'compared', latest, previous, addedCitations: latest.citations, removedCitations: previous.citations};
  }
  if (name === 'preview_market_observations') {
    const cells = (args.markets ?? [primary, ...comparisons]).flatMap(market => args.engines.map(engine => ({market, engine})));
    return {status: 'awaiting_confirmation', quote_id: 'c13d4592-5b1b-48ca-9a71-455152d95d95',
      cells, maximumSlots: cells.length, remainingBefore: usage.answers.remaining,
      grok: {maximumSlots: cells.filter(c => c.engine === 'grok').length, remainingBefore: usage.grokAnswers.remaining}};
  }
  return {status: 'not_dispatched'};
}

for await (const line of createInterface({input: process.stdin})) {
  const {id, method, params} = JSON.parse(line);
  if (id === undefined) continue;
  let result;
  if (method === 'initialize') result = {protocolVersion: params.protocolVersion, capabilities: {tools: {}},
    serverInfo: {name: 'layeris', version: '0.1.0'}};
  if (method === 'tools/list') result = {tools};
  if (method === 'tools/call') {
    const data = call(params.name, params.arguments ?? {});
    result = {structuredContent: data, content: [{type: 'text', text: JSON.stringify(data)}]};
  }
  console.log(JSON.stringify({jsonrpc: '2.0', id, ...(result ? {result} : {error: {code: -32601, message: 'Unknown method'}})}));
}

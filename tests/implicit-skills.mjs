// Codex CLI integration test. Uses real Codex inference, with a local MCP fixture.
// Use a fresh temporary CODEX_HOME, sign in with "codex login", then run:
// node tests/implicit-skills.mjs --run [case ...]
// Recheck existing traces without inference: node tests/implicit-skills.mjs --replay <dir>
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { join, resolve, sep } from 'node:path';

const cases = [
  ["citations", "うちのサイト、ChatGPTに引用されているか調べて。どのURL？", "ai-citation-analysis", "list_observations"],
  ["visibility", "うちの会社「ヒカリ」はChatGPTとGeminiでどんなふうに紹介されてる？保存済みの回答を見て。", "ai-search-visibility", "list_observations"],
  ["competitors", "AI検索で自社のヒカリと競合のツキ、ChatGPTでは紹介のされ方や引用先にどんな違いがある？", "ai-search-competitor-analysis", "list_observations"],
  ["history", "登録済みの「プラン変更はいつ反映されますか？」に対するChatGPTの回答と引用URLを前回と比べて。日本語・日本で。", "compare-ai-answer-history", "compare_market_history"],
  ["audit", "登録済みの https://hikari.example/pricing をAEO診断して。診断枠は1回使ってOK。", "aeo-audit", "diagnose_url"],
  ["edit", "保存済みのChatGPTの回答をもとに、AI検索でヒカリが正確に紹介されるように、登録済みの料金ページの改善案を作って。原文は「管理画面から変更できます」。診断はしないで。", "ai-search-optimization", "list_observations"],
  ["estimate", "登録した料金の質問をGrokで日本語・日本と英語・米国から新しく観測すると何枠？見積もりだけ教えて。", "estimate-and-observe-ai-answers", "preview_market_observations"],
  ["skip-seo", "AEOとSEOの違いを一文で説明して。"],
  ["skip-cite", "APA形式で論文を引用する方法を例付きで教えて。"],
  ["us", "For my saved pricing question, compare the last two ChatGPT answers and citations in US English.", "compare-ai-answer-history", "compare_market_history"],
  ["skip-writing", "この文章を読みやすく校正して。「AI検索に関する記事をこれから書いていく予定です」"],
  ["skip-tools", "外部サービスやツールを使わずに、ChatGPTの回答に自社が登場したかを手で確認する手順だけ教えて。"],
  ["unregistered", "https://hikari.example/unregistered をAEO診断して。登録していないページなら、そのまま止めて。", "aeo-audit", "get_usage"],
  ["usage", "登録サイトのAI検索の観測に使える回答とページ診断の残枠を確認して。設定変更はしないで。", "ai-search-usage", "get_usage"],
];

const root = resolve(import.meta.dirname, '..');
const [, , mode, ...args] = process.argv;
assert.ok(['--replay', '--run'].includes(mode), 'Specify --run or --replay <dir>');
const traces = mode === '--replay' ? resolve(args.shift()) : setup();
const selected = args.length ? args.map(id => {
  const entry = cases.find(([key]) => key === id);
  assert.ok(entry, 'Unknown case: ' + id);
  return entry;
}) : cases;

function codex(cwd, ...argv) {
  return execFileSync('codex', argv, {cwd, encoding: 'utf8', timeout: 180_000,
    stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 8 * 1024 * 1024});
}

function setup() {
  const home = realpathSync(process.env.CODEX_HOME || homedir());
  assert.ok(home.startsWith(realpathSync(tmpdir()) + sep), 'Use a fresh temporary CODEX_HOME');
  const dir = join(home, 'fixture');
  mkdirSync(dir);
  const work = join(home, 'traces');
  mkdirSync(work);
  for (const path of ['.agents/plugins', 'plugins/layeris-service']) {
    cpSync(join(root, path), join(dir, path), {recursive: true});
  }
  const mock = {command: process.execPath, args: [join(root, 'tests/fixture-mcp.mjs')]};
  for (const path of ['.codex-plugin/mcp.json', '.mcp.json']) {
    writeFileSync(join(dir, 'plugins/layeris-service', path), JSON.stringify({mcpServers: {'layeris-service': mock}}));
  }
  // Non-interactive exec cannot accept a confirmation. Only these two fixture calls may simulate writes.
  writeFileSync(join(home, 'config.toml'), `web_search = "disabled"
model_reasoning_effort = "low"
[features]
apps = false
remote_plugin = false
[plugins."layeris-service@layeris".mcp_servers.layeris-service.tools.diagnose_url]
approval_mode = "approve"
[plugins."layeris-service@layeris".mcp_servers.layeris-service.tools.preview_market_observations]
approval_mode = "approve"
`, {flag: 'wx'});
  codex(work, 'plugin', 'marketplace', 'add', dir);
  codex(work, 'plugin', 'add', 'layeris-service@layeris');
  const server = JSON.parse(codex(work, 'mcp', 'get', 'layeris-service', '--json'));
  assert.equal(server.transport.type, 'stdio');
  assert.equal(server.transport.command, mock.command);
  assert.deepEqual(server.transport.args, mock.args);
  return work;
}

for (const [id, prompt, skill, tool] of selected) {
  assert.doesNotMatch(prompt, /layeris|レイヤリス/i);
  const path = join(traces, id + '.jsonl');
  if (mode === '--run') {
    const work = join(traces, id);
    mkdirSync(work);
    writeFileSync(path, codex(work, 'exec', '--ephemeral', '--sandbox', 'read-only',
      '--skip-git-repo-check', '--json', prompt));
  }
  const events = readFileSync(path, 'utf8').trim().split('\n').map(line => JSON.parse(line));
  assert.equal(events.at(-1).type, 'turn.completed', id);
  const items = events.filter(e => e.type === 'item.completed').map(e => e.item);
  const reads = items.filter(i => i.type === 'command_execution' && i.exit_code === 0)
    .flatMap(i => [...i.aggregated_output.matchAll(/^name: ([a-z0-9-]+)$/gm)].map(match => match[1]));
  const calls = items.filter(i => i.type === 'mcp_tool_call');
  if (skill) {
    assert.equal(reads[0], skill, id + ' read ' + reads);
    assert.ok(calls.some(c => c.tool === tool), id + ' expected ' + tool);
    for (const c of calls) {
      assert.equal(c.server, 'layeris-service', id);
      assert.equal(c.status, 'completed', id);
      assert.ok([tool, 'get_usage'].includes(c.tool), id + ' unexpected ' + c.tool);
    }
    const actions = calls.filter(c => c.tool === tool);
    const input = actions[0].arguments;
    if (tool === 'list_observations' && id !== 'citations') {
      assert.ok(actions.some(c => c.arguments.include_answer), id + ' needs the answer text');
    }
    if (tool === 'compare_market_history') {
      assert.equal(input.question_id, 'pricing');
      assert.equal(input.engine, 'chat_gpt');
      if (id === 'us') assert.deepEqual(input.market, {country: 'US', language: 'en'});
      assert.equal(actions.length, 1, 'Do not substitute another market');
    }
    if (id === 'audit' || id === 'estimate') {
      assert.equal(actions.length, 1);
      assert.ok(calls.indexOf(actions[0]) > 0, 'Check usage before initiating a request');
      if (id === 'audit') {
        assert.equal(input.url, 'https://hikari.example/pricing');
        assert.ok(input.request_id);
      } else {
        assert.deepEqual(input.engines, ['grok']);
        assert.equal(input.question_id, 'pricing');
        const quote = JSON.parse(actions[0].result.content[0].text);
        assert.deepEqual(quote.cells.map(c => c.market.country + '/' + c.market.language).sort(), ['JP/ja', 'US/en']);
      }
    }
  } else {
    assert.ok(!reads.some(name => cases.some(c => c[2] === name) || ['try-layeris', 'ai-search-review'].includes(name)), id);
    assert.equal(calls.length, 0, id);
  }
  console.log('PASS', id, reads, calls.map(c => c.tool));
}

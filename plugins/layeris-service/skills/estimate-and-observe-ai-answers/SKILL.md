---
name: estimate-and-observe-ai-answers
description: Estimate usage or capture new ChatGPT, Gemini or Grok answers for a registered question across markets. 「登録した質問で新しいAI回答を取得」「日米のGrok観測は何枠？」などに使う。保存済みの回答や前回差分を読むだけなら使わない。
---

# 新規観測と見積もり

- `layeris-service` MCP の `get_usage` で登録済み質問、`siteMarkets`、`observationEngines`、共有の残枠を確認する。接続が必要ならアカウント認可を案内する。Freeや枠不足は[利用状況](../ai-search-usage/SKILL.md)に従う。
- 国・言語は会話の言語と分け、対象読者に合わせる。今回の選択で設定は変更しない。登録した質問文はそのまま使い、翻訳や言い換えには別の質問登録が必要。条件が曖昧なら不足分だけ確認する。
- 保存済みの確認で足りる場合は[履歴を読む](../ai-search-review/references/saved-answers.md)。主市場のChatGPTまたはGeminiの1件を新しく取得する明確な依頼では、回答枠を使うことを伝え、`observe_answer` に `question_id`、`engine`、新しい `request_id`（UUID）を渡す。再送は同じIDで行う。
- 見積もりのみ、比較市場を含む取得、複数件、Grokは `preview_market_observations` に `question_id`、`engines`、対象だけを含む `markets` を渡す。市場省略時は主市場と全比較市場になる。対象市場・AIサービス・最大消費・現在の残数を表示し、見積もりだけなら終了する。
- 実行する場合は `awaiting_confirmation` の見積もりについて次の応答で承認を受けてから、同じ `quote_id` と `confirmed: true` で `run_market_observations` を呼ぶ。再送も同じIDを使う。期限切れの再送で過去の依頼が返ったらその履歴を先に示す。未取得分を希望された場合のみ新しく見積もる。
- Grokは `observationEngines` に `grok` がある場合に限り、主市場1件でも見積もりと承認が必要。共有枠と内数のGrok枠を別々に示す。Proでは月500回答のうちGrokは最大50回答。取得元は「Grok API（Web Search）」と、国は検索地域の目安と案内する。
- `grok_limit_reached` が返ったら、`get_usage` でGrokの残枠（`grokAnswers.remaining`）と共有の残枠（`answers.remaining`）を確認する。どちらかが0なら保存済みの履歴を案内する。両方に残枠があれば、たとえば日米を希望して残り1件なら、どちらの市場を優先するか利用者に聞く。選ばれた未送信の市場だけを再見積もりし、新しい見積もりへの承認を待って実行する。
- 見積もりで枠は確保しない。承認時に残数を再確認し、未取得分をまとめて確保できない場合は新しい送信を始めない。返された `requests` に以前の依頼があれば、その状況も表示する。
- `completed_with_missing` は、結果が返った市場と回答本文を取得できなかった市場を分けて示す。`outcome_unknown` は送信済みで結果を確認できない依頼がある状態で、該当市場・サービス・依頼IDと確定済みの結果を表示する。確認には同じ見積もりIDを使い、不明な依頼を新しいIDで再送しない。`not_dispatched` は未送信を意味する。
- `site_not_in_plan` は、そのサイトが現在のプランの対象サイト数を超えていることを示す。今回の呼び出しによる追加消費はないと伝え、対象サイトを確認する。
- ツールが未提供の接続先では、市場別の新規取得を単発取得の繰り返しで代用しない。

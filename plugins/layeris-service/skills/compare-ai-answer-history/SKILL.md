---
name: compare-ai-answer-history
description: Compare the last two recorded AI search answers and citation changes for a question and market. 「前回からChatGPTの回答は変わった？」「Geminiの引用元の増減を教えて」に使う。定期実行の設定や新しい回答の取得は含まない。
---

# 前回と今回の回答・引用の差

1. `layeris-service` MCP で登録済み質問のIDや市場が必要なら `get_usage` の `questions` と `siteMarkets` を確認する。未接続ならLayerisへの認可を案内する。
2. `compare_market_history` に `question_id`、`engine`、指定された `market` を渡す。省略時はサイトの主市場。質問・AI・国・言語をそろえて最新2件を比較する。他の期間を指定されたときは[保存済み回答](../ai-search-review/references/saved-answers.md)から該当する記録だけを使う。
3. `compared` なら `previous` と `latest` の日時と回答差、`addedCitations` と `removedCitations` のURLを示す。変更との因果は断定しない。Grokの取得元はGrok API（Web Search）で、国は検索地域の目安。
4. `insufficient_history` なら `available` 件と示す。直近2件の依頼では返された `latest` に本文と引用が含まれるので、同じ内容を一覧で再取得しない。`model_changed` なら両方のモデル名を示し同条件の比較から外す。別の市場を補充せず、新規取得も行わない。

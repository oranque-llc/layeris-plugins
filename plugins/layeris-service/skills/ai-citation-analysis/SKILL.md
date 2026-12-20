---
name: ai-citation-analysis
description: Find which URLs ChatGPT, Gemini or Grok cited for a site in recorded AI answers. 「うちのサイトはChatGPTに引用されている？」「AI回答の参照元を一覧にして」に使う。過去との比較、論文の引用形式、一般の被リンク調査は対象外。
---

# AI回答の引用元

直近2件の変化を求められたときは、一覧の取得を省き[履歴比較](../compare-ai-answer-history/SKILL.md)に進む。

[保存済み回答の手順](../ai-search-review/references/saved-answers.md)に従い `list_observations` を読む。URLの一覧だけなら本文は不要。

- `observation.citations` に実際に含まれるURLを、質問・AI別に示す。URLのホストを登録ドメインと照合し、自社、外部を区別する。別サイトのパスやクエリに含まれる文字列で自社判定しない。
- `pageUrl` は観測対象。本文中の名前、単なるリンク、対象ページの登録はいずれも引用の証拠にならない。
- 頻度を求められたら、一つの回答で同一URLを複数回引用しても1回答と数え、確認できた回答数を添える。

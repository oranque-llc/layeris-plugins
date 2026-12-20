---
name: ai-search-visibility
description: Check whether and how ChatGPT, Gemini or Grok mentions our brand in saved AI search answers. 「AI検索でうちの会社は出てくる？」「自社製品はどう紹介されている？」など、自社の言及や紹介内容を確認するときに使う。
---

# AI回答での自社の紹介

[保存済み回答の手順](../ai-search-review/references/saved-answers.md)に従い、`list_observations` で本文を取得する。一般的なAI検索の解説には使わない。

1. 利用者が指定した社名・製品名や確認できた別名を本文と照合し、紹介箇所を短く抜粋する。ドメインだけで社名が特定できなければ、URLの引用と名前の言及を分け、不足する名称だけ確認する。
2. 質問とAIごとに「本文での言及」「自社URLの引用」を別々に示す。分母は評価可能な回答に限る。根拠のない順位・市場全体の露出率は出さない。
3. 引用先の内訳も必要なら同じデータで[引用元の手順](../ai-citation-analysis/SKILL.md)を使う。

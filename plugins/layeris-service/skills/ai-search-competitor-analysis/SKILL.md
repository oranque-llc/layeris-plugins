---
name: ai-search-competitor-analysis
description: Compare how a brand and competitors appear and are cited in the same saved AI search answers. 「ChatGPTで自社と競合のどちらが紹介・引用されている？」などに使う。一般の競合調査、価格調査や検索順位調査は対象外。
---

# AI回答での競合比較

[保存済み回答の手順](../ai-search-review/references/saved-answers.md)に従って `list_observations` で本文を取得する。競合のサイト登録や新規観測は行わない。

1. 同一の質問・AI・市場・時点の回答内で比較する。企業とURLの対応は登録情報や利用者が示したドメインで確認し、対応が不明なURLは回答全体の引用元として示す。指定された競合名・ドメインを使い、指定がなければ本文が明示した比較候補に限る。引用元の媒体を競合企業とみなさない。
2. 各社について本文の紹介箇所と実際の引用URLを並べる。どちらか一方しか確認できない場合もそのまま示す。言及のなかった回答と欠測を分ける。
3. 比較できる回答がない場合は不足する条件を示す。回答の掲載順からAI検索全体の順位や優劣を推定しない。

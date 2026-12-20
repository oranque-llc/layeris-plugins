---
name: ai-search-usage
description: Check AI answer and diagnosis quotas, registered sites, questions and target markets in Layeris. AI検索の観測・ページ診断の残枠、契約、登録済みの質問、国・言語設定の確認や変更に使う。新規観測の見積もりや、AIサービス自体の料金・利用制限は除く。
---

# AI検索の利用枠と登録内容

「残り何枠」はここで確認する。「この質問を送ったら何枠使う？」など、新規観測の見積もり・実行には[新規観測の手順](../estimate-and-observe-ai-answers/SKILL.md)を使う。

Layerisの `layeris-service` MCP の `get_usage` で登録サイト、質問、利用枠と `siteMarkets` を確認する。接続できなければアカウントの認可を案内し、実データを推測しない。残枠は回答・Grokの内数・ページ診断で分け、確認だけの依頼では読み取りに限る。

国と言語は対象読者に合わせる。「今回は米国だけ」ならその依頼の市場だけを指定する。「今後も」のように保存を求められたときだけ `set_site_markets` に登録ドメイン・主市場・比較市場の全体を渡す。既存の対象を誤って削除しない。変更箇所が曖昧なら先に確認する。設定だけでは回答を取得しない。

## Freeの利用状況

- 利用者の言語で案内する。Freeの回答取得の状態は `get_usage` の `trial.status` で確認する。回答取得の残り回数は `trial.sends.remaining`、ページの簡易チェックの残り回数は `trial.previews.remaining`、試用期限は `trial.expiresAt` を使う。本文が取得できない送信も回答取得枠に含まれる。
- `free_budget_reached` の場合は「ChatGPT・Geminiの新しい回答の取得は現在停止中です」または “Getting new answers from ChatGPT and Gemini is currently paused.” と伝える。残り0回だけを見て使い切ったと判断せず、新しい取得は再送しない。必要に応じて、保存済みの回答・引用元と簡易チェックの残り回数を案内する。
- `trial_limit_reached` は利用枠の上限、`trial_expired` は試用期限の終了を伝える。`trial_unavailable` は試用開始日の確認ができないと伝える。新しい回答が取得できない状態でも、履歴を頼まれたら `list_observations` を使う。

## 契約の確認とProの案内

- プランや残数を聞かれたら `get_usage` の `plan` と利用枠を確認する。料金やProについて聞かれた場合、Freeの利用枠に達した場合、または試用が終了した場合は、利用者の言語に合う `planInformationUrls.ja` または `planInformationUrls.en` を案内する。旧形式では `planInformationUrl` が利用者の言語に合えばそれを使い、合わない場合やURLがない場合は [初回体験](../try-layeris/SKILL.md)の同じ言語の料金リンクを使う。会話がフランス語のみで、フランス語の料金URLがない場合は、料金ページを英語の既存ページへ引き継ぐと説明し、[Pricing](https://layeris.net/en/pricing) を案内する。
- Proの申込みではMCPと同じLayerisアカウントでログインし、Webの購入画面へ進むよう案内する。購入受付の状態は購入画面に従う。カード情報の入力はStripe Checkoutで行う。
- 購入後は `get_usage` を再取得して `plan` が `pro` か、月500回答・50診断・3サイトの枠が表示されるかを確認する。CodexとClaude Codeは、同じLayerisアカウントに接続すると契約・残数を共有する。
- 決済後もFreeと表示される場合は、Webの購入結果と接続したLayerisアカウントを確認する。反映待ちの場合は後で `get_usage` を再確認する。再購入は案内しない。

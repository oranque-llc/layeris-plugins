---
name: ai-search-review
description: Layerisのサービス用MCPでChatGPT・Geminiと、利用可能な場合はGrokの観測回答・引用URLを確認し、登録済みページの診断結果を読み解く。サイト別の市場設定や、国と言語を指定した履歴比較・回答取得にも使う。
---

# Layerisの観測とページ診断

- 初回体験や架空データのデモには `try-layeris` を使う。自社サイトの実データを扱うときは、利用者がLayerisのサービス用MCPに接続してからこのSkillを使う。
- 接続が必要な場合はLayerisのアカウント認可を案内する。サンプルは認可前から体験できる。
- 保存済みの回答と引用元には `list_observations` を使う。本文が必要なら `include_answer: true` を指定する。質問・対象サービス・取得日時を示し、本文の欠測と引用0件を区別する。
- ページ診断には登録済みURLを指定する。残数は `get_usage` で確認し、`diagnose_url` には診断ごとに新しい依頼IDを付ける。通信エラーから再試行する場合は同じIDを使う。
- 診断の原文と引用URLを根拠として提示する。ページの公開や修正は利用者が承認した手順で進める。

## 対象市場と履歴の比較

- 国・言語は利用者が対象にしたい読者に合わせる。会話の言語とサイトの市場を別々に扱う。サイトの既定値は `get_usage` の `siteMarkets` で確認する。「今後も米国を対象に」のような設定変更では `set_site_markets` を使う。「今回は米国だけ」は今回の選択に限る。
- 回答を取得するときは登録済みの質問文をそのまま送り、国と言語を取得条件に指定する。別の言い回しや翻訳文を試したい場合は別の質問として登録する。
- 「前回と比べて」は `compare_market_history` で同じ質問・AIサービス・国・言語の保存済み回答を比較する。市場指定を省くと主市場になる。2件未満なら取得済みの件数を伝え、別の市場を代用しない。
- ChatGPT・Geminiを主市場で1件取得する場合は `observe_answer`。比較市場を含む取得は必ず `preview_market_observations` を先に使い、対象市場とAIサービス、最大何回使うか、現在の残数を利用者に表示する。見積もりだけを求められたらそこで終了する。実行の承認を次の応答で受けてから、同じ `quote_id` で `run_market_observations` を呼ぶ。再送も同じIDを使う。期限切れの再送で過去の依頼が返ったら、その履歴を先に示す。未取得分を利用者が希望する場合のみ新しい見積もりを提示する。比較対象の追加や履歴の表示自体には回答取得枠を使わない。
- Grokの新規観測は、`get_usage.observationEngines` に `grok` が表示される場合に、主市場1件でも見積もりと承認を経て実行する。Proでは月500回答のうちGrokを50回答まで取得できる。残数は `get_usage.grokAnswers` と共有の `answers` を確認し、`grok_limit_reached` の場合は再送せず履歴を案内する。取得元は「Grok API（Web Search）」と、国は検索地域の目安と案内する。履歴が `model_changed` の場合は両方のモデル名を示し、同一条件の差分として扱わない。
- 見積もりで枠は確保しない。承認時に残数を再確認し、未取得分をまとめて確保できない場合は新しい送信を始めない。返された `requests` に以前の依頼があれば、その状況も表示する。
- `completed_with_missing` は、結果が返った市場と回答本文を取得できなかった市場を分けて示す。`outcome_unknown` は送信済みで結果を確認できない依頼がある状態で、該当市場・サービス・依頼IDと確定済みの結果を表示する。確認には同じ見積もりIDを使い、不明な依頼を新しいIDで再送しない。`not_dispatched` は未送信を意味する。
- `site_not_in_plan` は、そのサイトが現在のプランの対象サイト数を超えていることを示す。今回の呼び出しによる追加消費はないと伝え、対象サイトを確認する。
- ツールが未提供の接続先では、市場別の新規取得を単発取得の繰り返しで代用しない。

## Freeの利用状況

- 利用者の言語で案内する。Freeの回答取得の状態は `get_usage` の `trial.status` で確認する。回答取得の残り回数は `trial.sends.remaining`、ページの簡易チェックの残り回数は `trial.previews.remaining`、試用期限は `trial.expiresAt` を使う。本文が取得できない送信も回答取得枠に含まれる。
- `free_budget_reached` の場合は「ChatGPT・Geminiの新しい回答の取得は現在停止中です」または “Getting new answers from ChatGPT and Gemini is currently paused.” と伝える。残り0回だけを見て使い切ったと判断せず、新しい取得は再送しない。必要に応じて、保存済みの回答・引用元と簡易チェックの残り回数を案内する。
- `trial_limit_reached` は利用枠の上限、`trial_expired` は試用期限の終了を伝える。`trial_unavailable` は試用開始日の確認ができないと伝える。新しい回答が取得できない状態でも、履歴を頼まれたら `list_observations` を使う。

## 契約の確認とProの案内

- プランや残数を聞かれたら `get_usage` の `plan` と利用枠を確認する。料金やProについて聞かれた場合、Freeの利用枠に達した場合、または試用が終了した場合は、利用者の言語に合う `planInformationUrls.ja` または `planInformationUrls.en` を案内する。旧形式では `planInformationUrl` が利用者の言語に合えばそれを使い、合わない場合やURLがない場合は `try-layeris` の同じ言語の料金リンクを使う。
- Proの申込みではMCPと同じLayerisアカウントでログインし、Webの購入画面へ進むよう案内する。購入受付の状態は購入画面に従う。カード情報の入力はStripe Checkoutで行う。
- 購入後は `get_usage` を再取得して `plan` が `pro` か、月500回答・50診断・3サイトの枠が表示されるかを確認する。CodexとClaude Codeは、同じLayerisアカウントに接続すると契約・残数を共有する。
- 決済後もFreeと表示される場合は、Webの購入結果と接続したLayerisアカウントを確認する。反映待ちの場合は後で `get_usage` を再確認する。再購入は案内しない。

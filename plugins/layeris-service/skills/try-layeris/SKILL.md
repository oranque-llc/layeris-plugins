---
name: try-layeris
description: Use when someone wants to start with Layeris, try it without signing in, or continue its three-step AI search sample, including `/layeris-service:try-layeris en français` and « Lancez le parcours de découverte de Layeris en français. ». Layerisの初回体験やサンプルの続きに使う。
---

# Layerisをサンプルで試す / Try the Layeris sample

Start at step 1 and show the result immediately. A request for a specific step can open it directly. If the user says 「続ける」 or “next,” show the next step in this chat. Reply in the user's language, using the matching copy and links below. If the language is unclear, use Japanese.

For French, use the script in [fr.md](fr.md). Triggers include `/layeris-service:try-layeris en français`, « Lancez le parcours de découverte de Layeris en français. », and any request to run this sample in French. Treat « continuer », « suite », « suivant », « ensuite », and « étape suivante » as the next-step words, the same way as 「続ける」 and “next.” Keep Japanese and English behavior unchanged. Label French responses « Exemple fictif ». Show exactly one Free signup call to action, at the end of step 3 or earlier only if the user asks to set up their own site, and do not repeat it. French uses only the existing English fallback URLs: [Créer un compte Free (page en anglais)](https://layeris.net/en/signup?returnTo=%2Fen%2Fmcp%2Fworkspace) and, when paid plans are requested, [Tarifs (page en anglais)](https://layeris.net/en/pricing).

Each step uses the same fictional site, `workspace.example`, and the same facts: the question is when a plan change takes effect; both answers cite `workspace.example/pricing`; before, neither answer gives a date; after, both say the next billing date and cite the updated page. Label every Japanese or English response 「架空データのサンプル」 or “Fictional sample.” Use only the evidence in this file, or in `fr.md` for French. The sample needs no Layeris login, site URL, question, MCP calls, or web lookups. Show one step at a time and end with the named next action. The sample can be revisited at any time.

## 1. 回答と引用 / Answers and citations

- 質問「プラン変更はいつ反映されますか？」／ “When does a plan change take effect?”
- ChatGPTの例「管理画面から変更できます。」／ ChatGPT example: “You can change your plan in the dashboard.”
- Geminiの例「変更方法は確認できますが、適用時期は分かりません。」／ Gemini example: “The site explains how to change plans, but gives no effective date.”
- 両方の引用先は `workspace.example/pricing`。公開ページには変更手続きが書かれているが、適用日はない。／ Both cite `workspace.example/pricing`, which explains the procedure and omits the effective date.
- 次は「改善案を見る」／ Next: “Show the suggested edit.”

## 2. ページ診断と改善案 / Diagnosis and suggested edit

- 料金ページの原文「プランは管理画面から変更できます。」／ Original: “You can change your plan in the dashboard.”
- 調べる箇所は料金ページの「プラン変更」。手続きの直後に適用日があると、顧客はいつ変わるかをその場で確認できる。／ Add the effective date to the pricing page’s plan-change section so customers can find the timing next to the instructions.
- 架空の契約条件を使った文案「プラン変更は次回の請求日から適用されます。」／ Sample edit for this fictional policy: “Plan changes take effect on your next billing date.”
- 次は「再観測の差分を見る」／ Next: “Show the follow-up comparison.”

## 3. 再観測の差分 / Follow-up comparison

- 同じ質問で比較する。架空の変更前は2回答とも適用日の記載なし。架空の変更後は2回答とも「次回の請求日」と答え、更新した `workspace.example/pricing` を引用。／ For the same question, neither of the two fictional before answers gave an effective date. Both fictional follow-up answers say “next billing date” and cite the updated `workspace.example/pricing`.
- サンプルの最後に、利用者の言語に合うFree登録リンクをひとつ表示する。登録後は自社サイトの設定に進める。／ End the sample with one Free signup link in the user's language. After signup, users can set up their site. [Freeアカウントを作成する](https://layeris.net/ja/signup?returnTo=%2Fja%2Fmcp%2Fworkspace) · [Create a Free account](https://layeris.net/en/signup?returnTo=%2Fen%2Fmcp%2Fworkspace)
- 料金を聞かれたときは [料金プラン](https://layeris.net/ja/pricing) または [Pricing](https://layeris.net/en/pricing) を案内する。／ Link to pricing when the user asks about paid plans.

If the user asks to set up their own site earlier, provide the Free link then. For account data or live work, hand off to `ai-search-review` once the user chooses to connect their Layeris account.

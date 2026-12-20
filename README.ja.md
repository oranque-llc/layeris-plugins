# Codex・Claude Codeで使うLayeris

[English](README.md) · [Français](README.fr.md)

ChatGPT・Geminiが自社をどう紹介し、どのページを引用しているかをLayerisで確認できます。ページ診断が使えるプランでは、登録済みページの改善案を根拠とともに確認できます。

両プラグインは共通MCPの `https://layeris.net/api/mcp` に接続します。CodexとClaude Codeで同じLayerisアカウントを選んで接続すると、登録サイト、観測履歴、利用枠を共有できます。

## 登録なしで試す

### Codex

Layerisマーケットプレイスを追加すると、プラグイン一覧からLayerisを選べます。ターミナルからもインストールできます。

```sh
codex plugin marketplace add oranque-llc/layeris-plugins
codex plugin add layeris-service@layeris
```

新しいチャットで「Layerisの初回体験をサンプルで始める」を選びます。

### Claude Code

```sh
claude plugin marketplace add oranque-llc/layeris-plugins
claude plugin install layeris-service@layeris
```

新しいセッションで `/layeris-service:try-layeris` を実行します。

回答と引用、ページの改善案、再観測の差分を、同じ架空のサイトで3ステップ体験できます。

## 自社サイトで始める

[Freeアカウントを作成](https://layeris.net/ja/signup?returnTo=%2Fja%2Fmcp%2Fworkspace)すると、観測設定で自社サイトを登録できます。Codexでは `codex mcp login layeris-service`、Claude Codeでは `/mcp` からLayerisへの接続を許可します。

## 国・言語を指定して回答を比べる

サイトごとに、主な市場と追加で比較する市場（最大5件）を設定できます。各市場は国と言語の組み合わせです。例えば、CodexでもClaude Codeでも次のように頼めます。

1. **市場を設定する** 「登録サイトの主な市場を日本・日本語、比較する市場を米国・英語にして」
2. **必要な枠を確認する** 「登録済みの料金の質問を両市場でChatGPTとGeminiに聞いたら、最大何枠使う？」この例は2市場 × 2サービスで最大4枠です。見積もり時には枠を消費せず、承認すると取得を開始します。登録した質問文は両市場でそのまま使います。
3. **保存済みの回答を比べる** 「米国・英語で、同じ料金の質問に対するGeminiの前回と今回の回答、増えた引用先と消えた引用先を見せて」。履歴の比較は取得枠を使いません。同じ条件の回答が1件なら、その件数をお知らせします。

## Grokの回答を観測する

アカウントで利用できる観測先にGrokが表示される場合は、「登録済みの料金の質問をGrokで日本と米国から観測すると、何枠使うか見積もって」と依頼できます。見積もりを確認し、承認すると観測を始めます。Proでは、サイトと接続先で共有する月500回答のうち、Grokを月50回答まで取得できます。

## 名前を指定せずに依頼する

インストール後、Codexの新しいチャットで、調べたいことをそのまま入力できます。実データを使うには接続が必要です。

| 依頼例 | 対応するSkill |
| --- | --- |
| ChatGPTとGeminiで自社はどう紹介されている？ | `ai-search-visibility` |
| ChatGPTが引用した自社のURLを一覧にして | `ai-citation-analysis` |
| 同じAI回答で、自社と競合はどう紹介されている？ | `ai-search-competitor-analysis` |
| 前回から増えた引用元と消えた引用元は？ | `compare-ai-answer-history` |
| 登録した料金ページをAEO診断して | `aeo-audit` |
| 保存済みのAI回答とページ原文から修正案を作って | `ai-search-optimization` |
| 登録済みの質問と、回答・診断の残枠を確認して | `ai-search-usage` |
| 登録した質問を日米でGrokに聞く場合の枠を見積もって | `estimate-and-observe-ai-answers` |

自動選択は依頼内容や環境によって変わります。選ばれない場合は、上のSkill名を指定できます。従来の `ai-search-review` からも各手順に進めます。

履歴の確認は取得枠を使いません。競合比較は同じ回答内で確認できる範囲に限ります。新規観測と診断の利用可否は、アカウントの機能と利用枠に応じます。

## リリース

変更内容とクライアント別の配布バージョンは、[リリースノート](https://github.com/oranque-llc/layeris-plugins/releases)をご覧ください。

## ライセンス

プラグインのソース、設定、Skillは[MITライセンス](LICENSE)で公開しています。Layerisのロゴなどのブランド素材はMITの適用対象外です。詳細は[ブランド素材の権利表記](plugins/layeris-service/assets/LICENSE)をご覧ください。

[Layeris公式サイト](https://layeris.net/ja/) · [プライバシーポリシー](https://oranque.jp/ja/legal/privacy)

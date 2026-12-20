# Layeris for Codex and Claude Code

[日本語](README.ja.md) · [Français](README.fr.md)

Use Layeris to see how ChatGPT and Gemini describe your business, review the pages they cite, and get evidence-backed recommendations for registered pages when diagnosis is available on your plan.

Both plugins connect to the hosted Layeris MCP at `https://layeris.net/api/mcp`. Authorize the same Layeris account in both clients to share registered sites, observations, and usage limits.

## Try the sample without a Layeris account

### Codex

Add the marketplace to find Layeris in the plugin list, or install it from the terminal.

```sh
codex plugin marketplace add oranque-llc/layeris-plugins
codex plugin add layeris-service@layeris
```

In a new chat, choose “Start the Layeris sample walkthrough.”

### Claude Code

```sh
claude plugin marketplace add oranque-llc/layeris-plugins
claude plugin install layeris-service@layeris
```

In a new session, run `/layeris-service:try-layeris in English`.

Explore answers and citations, a suggested page edit, and a follow-up comparison in three steps using the same fictional site.

## Get started with your own site

[Create a Free account](https://layeris.net/en/signup?returnTo=%2Fen%2Fmcp%2Fworkspace) to open observation settings and register your site. Authorize Layeris with `codex mcp login layeris-service` in Codex or `/mcp` in Claude Code.

## Compare answers by country and language

Choose a primary market and up to five comparison markets for each site. Each market is a country and language pair. Try these requests in either client.

1. **Set markets.** “For my registered site, set Japan with Japanese as the primary market and add the US with English for comparison.”
2. **Check the allowance first.** “How many slots would it take to ask my saved pricing question in both markets using ChatGPT and Gemini?” Two markets and two services need up to four slots. An estimate uses no slots. Answer retrieval starts after you approve. Both markets receive the question as written.
3. **Compare saved answers.** “For the US in English, compare the last two Gemini answers to my pricing question. Which citation URLs appeared or disappeared?” Reading history uses no slots. If only one matching answer exists, Layeris reports that count.

## Observe Grok answers

When Grok appears in your account’s available observation engines, try “Estimate the slots to observe my saved pricing question with Grok in Japan and the US.” Review the estimate and approve it to start the observation. Pro includes up to 50 Grok answers per month within its 500-answer allowance, shared across sites and clients.

## Ask in a new Codex chat

Once connected, you can ask about your site without naming the plugin.

- “How do ChatGPT and Gemini describe us? Which of our URLs do they cite?”
- “Compare how the same saved AI answers describe us and our competitors.”
- “Which citations changed since the previous answer?”
- “Draft edits from the saved answers and my pricing page text.”

Codex can select a skill from the request. If it misses, name the [specific skill](plugins/layeris-service/skills/) or use `ai-search-review`. Reading saved answers uses no answer slots. New observations and page audits depend on your account’s features and allowance.

## Releases

See the [release notes](https://github.com/oranque-llc/layeris-plugins/releases) for changes and the version shipped for each client.

## License

The plugin source, configuration, and skills are available under the [MIT License](LICENSE). Layeris logos and brand artwork are excluded from MIT and covered by the [brand asset notice](plugins/layeris-service/assets/LICENSE).

[Layeris website](https://layeris.net/en/) · [Privacy policy](https://oranque.jp/en/legal/privacy)

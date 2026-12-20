# Layeris pour Codex et Claude Code

[English](README.md) · [日本語](README.ja.md)

Utilisez Layeris pour voir comment ChatGPT et Gemini présentent votre activité, examiner les pages qu’ils citent et, lorsque le diagnostic est disponible dans votre offre, obtenir des recommandations étayées pour les pages enregistrées.

Les deux extensions se connectent au MCP Layeris hébergé à l’adresse `https://layeris.net/api/mcp`. Autorisez le même compte Layeris dans les deux clients afin de partager les sites enregistrés, les observations et les limites d’utilisation.

## Essayer l’exemple sans compte Layeris

### Codex

Ajoutez le dépôt de plugins pour afficher Layeris dans la liste des extensions, ou installez-le depuis le terminal.

```sh
codex plugin marketplace add oranque-llc/layeris-plugins
codex plugin add layeris-service@layeris
```

Dans une nouvelle conversation, saisissez « Lancez le parcours de découverte de Layeris en français. »

### Claude Code

```sh
claude plugin marketplace add oranque-llc/layeris-plugins
claude plugin install layeris-service@layeris
```

Dans une nouvelle session, exécutez `/layeris-service:try-layeris en français`.

Ce parcours en trois étapes, sur un même site fictif, présente les réponses et les citations, une modification de page proposée, puis une comparaison de suivi.

## Commencer avec votre propre site

[Créez un compte Free (page en anglais)](https://layeris.net/en/signup?returnTo=%2Fen%2Fmcp%2Fworkspace) pour ouvrir les réglages d’observation et enregistrer votre site. Autorisez Layeris avec `codex mcp login layeris-service` dans Codex, ou avec `/mcp` dans Claude Code.

Les tarifs figurent sur une page en anglais : [Tarifs (page en anglais)](https://layeris.net/en/pricing). L’aide aux intégrations est disponible en français : [intégrations](https://layeris.net/fr/integrations).

## Comparer les réponses selon le pays et la langue

Choisissez un marché principal et jusqu’à cinq marchés de comparaison pour chaque site. Chaque marché associe un pays et une langue. Vous pouvez formuler ces demandes dans Codex ou dans Claude Code.

1. **Définir les marchés.** « Pour mon site enregistré, définissez la France en français comme marché principal et ajoutez les États-Unis en anglais comme marché de comparaison. »
2. **Vérifier d’abord le quota.** « Combien de réponses décomptées du quota faudrait-il pour poser ma question enregistrée sur les tarifs dans les deux marchés, avec ChatGPT et Gemini ? » Deux marchés et deux services exigent jusqu’à quatre réponses décomptées du quota. L’estimation n’en consomme aucune. La récupération des réponses ne commence qu’après votre accord. La question enregistrée est envoyée telle quelle aux deux marchés.
3. **Comparer les réponses enregistrées.** « Pour les États-Unis en anglais, comparez les deux dernières réponses de Gemini à ma question sur les tarifs. Quelles URL citées sont apparues ou ont disparu ? » La lecture de l’historique ne consomme aucune réponse décomptée du quota. S’il n’existe qu’une seule réponse correspondante, Layeris indique ce nombre.

## Observer les réponses de Grok

Lorsque Grok figure parmi les moteurs d’observation disponibles pour votre compte, essayez : « Estimez les réponses décomptées du quota nécessaires pour observer ma question enregistrée sur les tarifs avec Grok en France et aux États-Unis. » Vérifiez l’estimation, puis approuvez-la pour lancer l’observation. Pro comprend jusqu’à 50 réponses Grok par mois dans son quota de 500 réponses, partagé entre les sites et les clients.

## Essayer dans une nouvelle conversation Codex

Une fois la connexion établie, vous pouvez poser vos questions sans nommer le plugin.

- « Comment ChatGPT et Gemini présentent-ils notre entreprise ? Quelles pages de notre site citent-ils ? »
- « Comparez notre entreprise et nos concurrents dans les mêmes réponses enregistrées. »
- « Quelles sources citées ont changé depuis la réponse précédente ? »
- « Proposez des modifications à partir des réponses enregistrées et du texte de notre page de tarifs. »

Codex peut sélectionner une compétence selon la demande. Si nécessaire, indiquez le [nom de la compétence](plugins/layeris-service/skills/) ou utilisez `ai-search-review`. Consulter les réponses enregistrées ne consomme aucun quota. Les nouvelles observations et les diagnostics dépendent des fonctions et des limites de votre compte.

## Versions

Consultez les [notes de version](https://github.com/oranque-llc/layeris-plugins/releases) pour les changements et la version distribuée à chaque client.

## Licence

Le code source de l’extension, la configuration et les skills sont publiés sous [licence MIT](LICENSE). Les logos Layeris et les visuels de marque sont exclus de la MIT et relèvent de la [mention sur les visuels de marque](plugins/layeris-service/assets/LICENSE).

[Site Layeris](https://layeris.net/fr) · [Aide aux intégrations](https://layeris.net/fr/integrations) · [Politique de confidentialité (en anglais)](https://oranque.jp/en/legal/privacy)

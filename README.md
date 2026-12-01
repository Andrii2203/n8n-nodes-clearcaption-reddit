# n8n-nodes-clearcaption-reddit

n8n community node: **search all of Reddit by keyword** — no Reddit account, OAuth app or cookies.
Runs [Reddit Search by ClearCaption](https://apify.com/clearcaption/reddit-search) on Apify. A post that matches several of your queries is returned once, with `matchedQueries`, and billed once.

## Install
n8n → **Settings → Community Nodes → Install** → `n8n-nodes-clearcaption-reddit`.

## Credentials
Apify API token (free account: https://console.apify.com/sign-up) → Settings → Integrations → API token.

## Node: ClearCaption Reddit → Search Posts
| field | what it does |
|---|---|
| Search Queries | Keywords or phrases, comma separated |
| Match | All words / Exact phrase |
| Subreddits | Optional, comma separated (empty = all of Reddit) |
| Days Back | 1–30. The node waits up to 5 minutes, so keep 1–3 days and schedule the workflow |
| Sort | Newest / Most upvoted / Most comments |
| Max Posts per Query | Limit per query |
| Include NSFW | Off by default |

Output: one item per post — `id, title, body, author, subreddit, createdAt, score, numComments, url, permalink, flair, nsfw, matchedQueries, scoreUpdatedAt`.
The node can also be used as a tool by the n8n AI Agent.

Typical workflow: **Schedule Trigger (daily)** → **ClearCaption Reddit** (`looking for a crm`, Exact phrase, 1 day) → Slack / Google Sheets / email.

## Price
$1.50 per 1,000 unique posts on the Apify Free plan ($1.25 Bronze, $1.10 Silver, $1.00 Gold+) plus $0.002 per run, billed by Apify.

MIT license.

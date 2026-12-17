# @captapi/n8n-nodes-captapi

This is an [n8n](https://n8n.io) community node. It adds the **Captapi Social Data** node to your workflows.

It returns public data from YouTube, TikTok, X and the Google ad library as structured JSON: transcripts, AI
summaries, comments and replies, channel and profile stats, search and competitor ads. 23 operations, one API key.

You pay in Captapi credits per call. Each operation's description shows its price. Cached results are free and
failed calls are never charged.

Looking for every Captapi endpoint (179 operations)? Use [`n8n-nodes-captapi`](https://www.npmjs.com/package/n8n-nodes-captapi).

[Installation](#installation) · [Credentials](#credentials) · [Operations](#operations) · [Compatibility](#compatibility) · [Resources](#resources)

## Installation

Follow the [community nodes installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in
the n8n docs, and enter `@captapi/n8n-nodes-captapi` as the package name.

## Credentials

1. Create an account at [captapi.com](https://captapi.com).
2. Copy an API key from the dashboard.
3. In n8n, create a **Captapi Social Data API** credential and paste the key.

The key is sent as a Bearer token. The credential test reads your credit balance (`GET /v1/account/balance`),
which costs 0 credits.

## Operations

Pick a **Resource**, then an **Operation**. Required inputs are shown as fields; optional inputs are under
**Options**. Each operation returns the API response as one item.

### YouTube

- YouTube Transcript
- YouTube Summarizer
- YouTube Video Details
- YouTube Comments
- YouTube Comment Replies
- YouTube Channel Details
- YouTube Search
- YouTube Channel Videos
- YouTube Playlist
- YouTube Channel Playlists
- YouTube Community Posts

### TikTok

- TikTok Transcript
- TikTok Comments
- TikTok Comment Replies
- TikTok Channel Details
- TikTok Music Posts
- TikTok Search Suggestions

Music posts: copy the music URL from TikTok; this node doesn't include video details.

### X (Twitter)

- Twitter/X Tweet Details
- Twitter/X Profile

### Google Ad Library

- Google Advertiser Search
- Google Company Ads
- Google Ad Details

### Account

- Credit Balance

The node can also be used as a tool by n8n AI agents.

## Compatibility

Built with `@n8n/node-cli` 1.5.6 (`n8nNodesApiVersion` 1).

## Resources

- [Captapi docs](https://captapi.com/docs)
- [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)

// GENERATED from the Captapi API catalog. Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const operationProperties: INodeProperties[] = [
	{
		"displayName": "Resource",
		"name": "resource",
		"type": "options",
		"noDataExpression": true,
		"options": [
			{
				"name": "Account",
				"value": "account"
			},
			{
				"name": "Google Ad Library",
				"value": "google_ad_library"
			},
			{
				"name": "TikTok",
				"value": "tiktok"
			},
			{
				"name": "X (Twitter)",
				"value": "twitter"
			},
			{
				"name": "YouTube",
				"value": "youtube"
			}
		],
		"default": "youtube"
	},
	{
		"displayName": "Operation",
		"name": "operation",
		"type": "options",
		"noDataExpression": true,
		"displayOptions": {
			"show": {
				"resource": [
					"youtube"
				]
			}
		},
		"options": [
			{
				"name": "YouTube Channel Details",
				"value": "youtube_channel_details",
				"action": "YouTube channel details",
				"description": "YouTube channel stats — ISO country, createdAt date-only, real banner or null, quote-aware SEO tags, absolute links. Flat 1 credit.",
				"routing": {
					"request": {
						"method": "GET",
						"url": "/v1/youtube/channel-details"
					}
				}
			},
			{
				"name": "YouTube Channel Playlists",
				"value": "youtube_channel_playlists",
				"action": "YouTube channel playlists",
				"description": "Channel playlists with cursor pagination — id, title, totalVideos, thumbnailUrl. Flat 2 credits/page.",
				"routing": {
					"request": {
						"method": "GET",
						"url": "/v1/youtube/channel-playlists"
					}
				}
			},
			{
				"name": "YouTube Channel Videos",
				"value": "youtube_channel_videos",
				"action": "YouTube channel videos",
				"description": "Channel uploads with cursor pagination — each video includes its exact publishedAt upload time. Cost: 2 credits.",
				"routing": {
					"request": {
						"method": "GET",
						"url": "/v1/youtube/channel-videos"
					}
				}
			},
			{
				"name": "YouTube Comment Replies",
				"value": "youtube_comment_replies",
				"action": "YouTube comment replies",
				"description": "Replies under a top-level comment — parentReplyCount + cursor. Nested reply ids return 404. Cost: 2 credits.",
				"routing": {
					"request": {
						"method": "GET",
						"url": "/v1/youtube/comment-replies"
					}
				}
			},
			{
				"name": "YouTube Comments",
				"value": "youtube_comments",
				"action": "YouTube comments",
				"description": "Get comments on any YouTube video — text, author, likes, and truncated publishedTimeApprox from the relative label, with cursor pagination (nextCursor + hasMore). totalComments carries totalCommentsIsApproximate (true when YouTube shows a rounded count such as 2.4K). Flat 2 credits per call; 0 when the video has comments turned off (commentsDisabled: true).",
				"routing": {
					"request": {
						"method": "GET",
						"url": "/v1/youtube/comments"
					}
				}
			},
			{
				"name": "YouTube Community Posts",
				"value": "youtube_community_posts",
				"action": "YouTube community posts",
				"description": "Community posts — channel{}, publishedTimeApprox, likeCountIsApproximate, linkedVideos[], cursor (1 credit).",
				"routing": {
					"request": {
						"method": "GET",
						"url": "/v1/youtube/community-posts"
					}
				}
			},
			{
				"name": "YouTube Playlist",
				"value": "youtube_playlist",
				"action": "YouTube playlist",
				"description": "Playlist metadata only — title, channel{}, totalVideos, thumbnailUrl. No videos[]. Flat 1 credit.",
				"routing": {
					"request": {
						"method": "GET",
						"url": "/v1/youtube/playlist"
					}
				}
			},
			{
				"name": "YouTube Search",
				"value": "youtube_search",
				"action": "YouTube search",
				"description": "YouTube search with cursor pagination — typed hits, ids, canonical URLs, filters (2 credits/page, 0 when a page finds nothing).",
				"routing": {
					"request": {
						"method": "GET",
						"url": "/v1/youtube/search"
					}
				}
			},
			{
				"name": "YouTube Summarizer",
				"value": "youtube_summarize",
				"action": "YouTube summarizer",
				"description": "AI summary from YouTube's published captions — same source as /transcript. Flat 3 credits; caption-miss 404 is free.",
				"routing": {
					"request": {
						"method": "GET",
						"url": "/v1/youtube/summarize"
					}
				}
			},
			{
				"name": "YouTube Transcript",
				"value": "youtube_transcript",
				"action": "YouTube transcript",
				"description": "YouTube's published captions with timestamps — not speech-to-text. Flat 1 credit; 404 is free.",
				"routing": {
					"request": {
						"method": "GET",
						"url": "/v1/youtube/transcript"
					}
				}
			},
			{
				"name": "YouTube Video Details",
				"value": "youtube_video_details",
				"action": "YouTube video details",
				"description": "YouTube video metadata + stats. Always includes degraded / degradedReason — retry when degraded is true. Cost: 1 credit.",
				"routing": {
					"request": {
						"method": "GET",
						"url": "/v1/youtube/video-details"
					}
				}
			}
		],
		"default": "youtube_channel_details"
	},
	{
		"displayName": "Operation",
		"name": "operation",
		"type": "options",
		"noDataExpression": true,
		"displayOptions": {
			"show": {
				"resource": [
					"tiktok"
				]
			}
		},
		"options": [
			{
				"name": "TikTok Channel Details",
				"value": "tiktok_channel_details",
				"action": "TikTok channel details",
				"description": "Resolve a TikTok @handle to id + secUid — createTime, ttSeller, bioLink, decoded privacy flags. Cost: 1 credit.",
				"routing": {
					"request": {
						"method": "GET",
						"url": "/v1/tiktok/channel-details"
					}
				}
			},
			{
				"name": "TikTok Comment Replies",
				"value": "tiktok_comment_replies",
				"action": "TikTok comment replies",
				"description": "Replies under a TikTok comment — same authorId/authorSecUid/commentLanguage shape as comments. Cost: 2 credits.",
				"routing": {
					"request": {
						"method": "GET",
						"url": "/v1/tiktok/comment-replies"
					}
				}
			},
			{
				"name": "TikTok Comments",
				"value": "tiktok_comments",
				"action": "TikTok comments",
				"description": "The TikTok Comments API works as a comment scraper you don't have to run: send a public video URL and get text, author, likes, language and time as JSON, page by page. Cost: 2 credits.",
				"routing": {
					"request": {
						"method": "GET",
						"url": "/v1/tiktok/comments"
					}
				}
			},
			{
				"name": "TikTok Music Posts",
				"value": "tiktok_music_posts",
				"action": "TikTok music posts",
				"description": "List TikTok videos that use a specific sound — caption, author, exact engagement, canonical hashtags, and mentions, with cursor pagination. Cost: 2 credits.",
				"routing": {
					"request": {
						"method": "GET",
						"url": "/v1/tiktok/music-posts"
					}
				}
			},
			{
				"name": "TikTok Search Suggestions",
				"value": "tiktok_search_suggestions",
				"action": "TikTok search suggestions",
				"description": "Get the autocomplete terms TikTok suggests in its search bar for a keyword — the real phrases people search, ranked, so you can find trending queries and long-tail keyword ideas. Cost: 2 credits.",
				"routing": {
					"request": {
						"method": "GET",
						"url": "/v1/tiktok/search-suggestions"
					}
				}
			},
			{
				"name": "TikTok Transcript",
				"value": "tiktok_transcript",
				"action": "TikTok transcript",
				"description": "Transcribe a public TikTok video to text: the full transcript, timestamped segments and the spoken language as JSON. Cost: 2 credits.",
				"routing": {
					"request": {
						"method": "GET",
						"url": "/v1/tiktok/transcript"
					}
				}
			}
		],
		"default": "tiktok_channel_details"
	},
	{
		"displayName": "Operation",
		"name": "operation",
		"type": "options",
		"noDataExpression": true,
		"displayOptions": {
			"show": {
				"resource": [
					"twitter"
				]
			}
		},
		"options": [
			{
				"name": "Twitter/X Profile",
				"value": "twitter_profile",
				"action": "Twitter/X profile",
				"description": "X profile: verified + blue/legacy/identity, displayName, avatar/banner, tipjar→contact{}, expanded website. Cost: 1 credit.",
				"routing": {
					"request": {
						"method": "GET",
						"url": "/v1/twitter/profile"
					}
				}
			},
			{
				"name": "Twitter/X Tweet Details",
				"value": "twitter_tweet_details",
				"action": "Twitter/X tweet details",
				"description": "One tweet as JSON — text, author (followers), likes/replies/retweets/quotes, media, ISO publishedAt. Cost: 1 credit.",
				"routing": {
					"request": {
						"method": "GET",
						"url": "/v1/twitter/tweet-details"
					}
				}
			}
		],
		"default": "twitter_profile"
	},
	{
		"displayName": "Operation",
		"name": "operation",
		"type": "options",
		"noDataExpression": true,
		"displayOptions": {
			"show": {
				"resource": [
					"google_ad_library"
				]
			}
		},
		"options": [
			{
				"name": "Google Ad Details",
				"value": "google_ad_library_ad_details",
				"action": "Google ad details",
				"description": "Google publishes spend and impression ranges only for election ads; commercial advertisers omit both. isActive is true when lastShown is within 7 UTC days. Cost: 2 credits.",
				"routing": {
					"request": {
						"method": "GET",
						"url": "/v1/ad-library/google/ad-details"
					}
				}
			},
			{
				"name": "Google Advertiser Search",
				"value": "google_ad_library_advertiser_search",
				"action": "Google advertiser search",
				"description": "Find Google Ads Transparency AR… entities — ranked multi-result (1 credit when found; empty is free).",
				"routing": {
					"request": {
						"method": "GET",
						"url": "/v1/ad-library/google/advertiser-search"
					}
				}
			},
			{
				"name": "Google Company Ads",
				"value": "google_ad_library_company_ads",
				"action": "Google company ads",
				"description": "Google publishes spend and impression ranges only for election ads; commercial advertisers omit both. isActive is true when lastShown is within 7 UTC days. Cost: 2 credits.",
				"routing": {
					"request": {
						"method": "GET",
						"url": "/v1/ad-library/google/company-ads"
					}
				}
			}
		],
		"default": "google_ad_library_ad_details"
	},
	{
		"displayName": "Operation",
		"name": "operation",
		"type": "options",
		"noDataExpression": true,
		"displayOptions": {
			"show": {
				"resource": [
					"account"
				]
			}
		},
		"options": [
			{
				"name": "Credit Balance",
				"value": "account_balance",
				"action": "Credit balance",
				"description": "Plan, subscription vs top-up credits, monthly quota, and renewsAt — 0 credits.",
				"routing": {
					"request": {
						"method": "GET",
						"url": "/v1/account/balance"
					}
				}
			}
		],
		"default": "account_balance"
	},
	{
		"displayName": "URL",
		"name": "url",
		"type": "string",
		"default": "",
		"description": "Public YouTube video URL, e.g. https://youtube.com/watch?v=ID. Not a TikTok/Instagram/Facebook URL. The URL platform must match this endpoint's platform. Do not pass cross-platform URLs, e.g. YouTube to TikTok, Instagram to Facebook, LinkedIn to X/Twitter, or Pinterest to Rumble.",
		"routing": {
			"send": {
				"type": "query",
				"property": "url"
			}
		},
		"displayOptions": {
			"show": {
				"resource": [
					"youtube"
				],
				"operation": [
					"youtube_transcript"
				]
			}
		},
		"placeholder": "e.g. https://youtube.com/watch?v=ID",
		"required": true
	},
	{
		"displayName": "Options",
		"name": "options",
		"type": "collection",
		"placeholder": "Add Option",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"youtube"
				],
				"operation": [
					"youtube_transcript"
				]
			}
		},
		"options": [
			{
				"displayName": "Cache",
				"name": "cache",
				"type": "boolean",
				"default": false,
				"description": "Whether to serve the result from the 24h response cache (0 credits on a hit). When off, every call fetches fresh data.",
				"routing": {
					"send": {
						"type": "query",
						"property": "cache"
					}
				}
			},
			{
				"displayName": "Language",
				"name": "language",
				"type": "string",
				"default": "",
				"description": "Preferred caption language as an ISO code, e.g. \"en\". Defaults to auto-detect.",
				"routing": {
					"send": {
						"type": "query",
						"property": "language"
					}
				}
			}
		]
	},
	{
		"displayName": "URL",
		"name": "url",
		"type": "string",
		"default": "",
		"description": "Public YouTube video URL, e.g. https://youtube.com/watch?v=ID. Not a TikTok/Instagram/Facebook URL. The URL platform must match this endpoint's platform. Do not pass cross-platform URLs, e.g. YouTube to TikTok, Instagram to Facebook, LinkedIn to X/Twitter, or Pinterest to Rumble.",
		"routing": {
			"send": {
				"type": "query",
				"property": "url"
			}
		},
		"displayOptions": {
			"show": {
				"resource": [
					"youtube"
				],
				"operation": [
					"youtube_summarize"
				]
			}
		},
		"placeholder": "e.g. https://youtube.com/watch?v=ID",
		"required": true
	},
	{
		"displayName": "Options",
		"name": "options",
		"type": "collection",
		"placeholder": "Add Option",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"youtube"
				],
				"operation": [
					"youtube_summarize"
				]
			}
		},
		"options": [
			{
				"displayName": "Cache",
				"name": "cache",
				"type": "boolean",
				"default": false,
				"description": "Whether to serve the result from the 24h response cache (0 credits on a hit). When off, every call fetches fresh data.",
				"routing": {
					"send": {
						"type": "query",
						"property": "cache"
					}
				}
			},
			{
				"displayName": "Language",
				"name": "language",
				"type": "string",
				"default": "",
				"description": "Preferred caption language as an ISO code, e.g. \"en\". Defaults to auto-detect.",
				"routing": {
					"send": {
						"type": "query",
						"property": "language"
					}
				}
			}
		]
	},
	{
		"displayName": "URL",
		"name": "url",
		"type": "string",
		"default": "",
		"description": "Public YouTube video URL, e.g. https://youtube.com/watch?v=ID. Not a TikTok/Instagram/Facebook URL. The URL platform must match this endpoint's platform. Do not pass cross-platform URLs, e.g. YouTube to TikTok, Instagram to Facebook, LinkedIn to X/Twitter, or Pinterest to Rumble.",
		"routing": {
			"send": {
				"type": "query",
				"property": "url"
			}
		},
		"displayOptions": {
			"show": {
				"resource": [
					"youtube"
				],
				"operation": [
					"youtube_video_details"
				]
			}
		},
		"placeholder": "e.g. https://youtube.com/watch?v=ID",
		"required": true
	},
	{
		"displayName": "Options",
		"name": "options",
		"type": "collection",
		"placeholder": "Add Option",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"youtube"
				],
				"operation": [
					"youtube_video_details"
				]
			}
		},
		"options": [
			{
				"displayName": "Cache",
				"name": "cache",
				"type": "boolean",
				"default": false,
				"description": "Whether to serve the result from the 24h response cache (0 credits on a hit). When off, every call fetches fresh data.",
				"routing": {
					"send": {
						"type": "query",
						"property": "cache"
					}
				}
			}
		]
	},
	{
		"displayName": "URL",
		"name": "url",
		"type": "string",
		"default": "",
		"description": "Public YouTube video URL, e.g. https://youtube.com/watch?v=ID. Not a TikTok/Instagram/Facebook URL. The URL platform must match this endpoint's platform. Do not pass cross-platform URLs, e.g. YouTube to TikTok, Instagram to Facebook, LinkedIn to X/Twitter, or Pinterest to Rumble.",
		"routing": {
			"send": {
				"type": "query",
				"property": "url"
			}
		},
		"displayOptions": {
			"show": {
				"resource": [
					"youtube"
				],
				"operation": [
					"youtube_comments"
				]
			}
		},
		"placeholder": "e.g. https://youtube.com/watch?v=ID",
		"required": true
	},
	{
		"displayName": "Options",
		"name": "options",
		"type": "collection",
		"placeholder": "Add Option",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"youtube"
				],
				"operation": [
					"youtube_comments"
				]
			}
		},
		"options": [
			{
				"displayName": "Cache",
				"name": "cache",
				"type": "boolean",
				"default": false,
				"description": "Whether to serve the result from the 24h response cache (0 credits on a hit). When off, every call fetches fresh data.",
				"routing": {
					"send": {
						"type": "query",
						"property": "cache"
					}
				}
			},
			{
				"displayName": "Cursor",
				"name": "cursor",
				"type": "string",
				"default": "",
				"description": "Pagination cursor. Leave empty for the first page; then pass the nextCursor value returned in the previous response.",
				"routing": {
					"send": {
						"type": "query",
						"property": "cursor"
					}
				}
			},
			{
				"displayName": "Limit",
				"name": "limit",
				"type": "number",
				"default": 50,
				"description": "Max items to return (default 50, max 500). Flat 2 credits per call.",
				"routing": {
					"send": {
						"type": "query",
						"property": "limit"
					}
				},
				"typeOptions": {
					"minValue": 1,
					"maxValue": 500
				}
			}
		]
	},
	{
		"displayName": "URL",
		"name": "url",
		"type": "string",
		"default": "",
		"description": "Public YouTube video URL, e.g. https://youtube.com/watch?v=ID. Not a TikTok/Instagram/Facebook URL. The URL platform must match this endpoint's platform. Do not pass cross-platform URLs, e.g. YouTube to TikTok, Instagram to Facebook, LinkedIn to X/Twitter, or Pinterest to Rumble.",
		"routing": {
			"send": {
				"type": "query",
				"property": "url"
			}
		},
		"displayOptions": {
			"show": {
				"resource": [
					"youtube"
				],
				"operation": [
					"youtube_comment_replies"
				]
			}
		},
		"placeholder": "e.g. https://youtube.com/watch?v=ID",
		"required": true
	},
	{
		"displayName": "Comment ID",
		"name": "commentId",
		"type": "string",
		"default": "",
		"description": "ID of the parent (top-level) comment to fetch replies for — from the comments endpoint. Legacy alias: comment_id.",
		"routing": {
			"send": {
				"type": "query",
				"property": "commentId"
			}
		},
		"displayOptions": {
			"show": {
				"resource": [
					"youtube"
				],
				"operation": [
					"youtube_comment_replies"
				]
			}
		},
		"required": true
	},
	{
		"displayName": "Options",
		"name": "options",
		"type": "collection",
		"placeholder": "Add Option",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"youtube"
				],
				"operation": [
					"youtube_comment_replies"
				]
			}
		},
		"options": [
			{
				"displayName": "Cache",
				"name": "cache",
				"type": "boolean",
				"default": false,
				"description": "Whether to serve the result from the 24h response cache (0 credits on a hit). When off, every call fetches fresh data.",
				"routing": {
					"send": {
						"type": "query",
						"property": "cache"
					}
				}
			},
			{
				"displayName": "Cursor",
				"name": "cursor",
				"type": "string",
				"default": "",
				"description": "Pagination cursor. Leave empty for the first page; then pass the nextCursor value returned in the previous response.",
				"routing": {
					"send": {
						"type": "query",
						"property": "cursor"
					}
				}
			},
			{
				"displayName": "Limit",
				"name": "limit",
				"type": "number",
				"default": 50,
				"description": "Max items to return (default 50, max 500). Flat 2 credits per call.",
				"routing": {
					"send": {
						"type": "query",
						"property": "limit"
					}
				},
				"typeOptions": {
					"minValue": 1,
					"maxValue": 500
				}
			}
		]
	},
	{
		"displayName": "URL",
		"name": "url",
		"type": "string",
		"default": "",
		"description": "YouTube channel URL, @handle, bare handle, or UC... channel ID, e.g. https://youtube.com/@handle or @mkbhd. The URL platform must match this endpoint's platform. Do not pass cross-platform URLs, e.g. YouTube to TikTok, Instagram to Facebook, LinkedIn to X/Twitter, or Pinterest to Rumble.",
		"routing": {
			"send": {
				"type": "query",
				"property": "url"
			}
		},
		"displayOptions": {
			"show": {
				"resource": [
					"youtube"
				],
				"operation": [
					"youtube_channel_details"
				]
			}
		},
		"placeholder": "e.g. https://youtube.com/@handle",
		"required": true
	},
	{
		"displayName": "Options",
		"name": "options",
		"type": "collection",
		"placeholder": "Add Option",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"youtube"
				],
				"operation": [
					"youtube_channel_details"
				]
			}
		},
		"options": [
			{
				"displayName": "Cache",
				"name": "cache",
				"type": "boolean",
				"default": false,
				"description": "Whether to serve the result from the 24h response cache (0 credits on a hit). When off, every call fetches fresh data.",
				"routing": {
					"send": {
						"type": "query",
						"property": "cache"
					}
				}
			}
		]
	},
	{
		"displayName": "Search Query",
		"name": "q",
		"type": "string",
		"default": "",
		"description": "Search query or keywords (min 2 characters).",
		"routing": {
			"send": {
				"type": "query",
				"property": "q"
			}
		},
		"displayOptions": {
			"show": {
				"resource": [
					"youtube"
				],
				"operation": [
					"youtube_search"
				]
			}
		},
		"required": true
	},
	{
		"displayName": "Options",
		"name": "options",
		"type": "collection",
		"placeholder": "Add Option",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"youtube"
				],
				"operation": [
					"youtube_search"
				]
			}
		},
		"options": [
			{
				"displayName": "Cache",
				"name": "cache",
				"type": "boolean",
				"default": false,
				"description": "Whether to serve the result from the 24h response cache (0 credits on a hit). When off, every call fetches fresh data.",
				"routing": {
					"send": {
						"type": "query",
						"property": "cache"
					}
				}
			},
			{
				"displayName": "Cursor",
				"name": "cursor",
				"type": "string",
				"default": "",
				"description": "Pagination cursor. Leave empty for the first page; then pass the nextCursor value returned in the previous response.",
				"routing": {
					"send": {
						"type": "query",
						"property": "cursor"
					}
				}
			},
			{
				"displayName": "Duration",
				"name": "duration",
				"type": "options",
				"default": "any",
				"description": "any | under_4 | 4_20 | over_20. Applies to long-form videos (not Shorts).",
				"routing": {
					"send": {
						"type": "query",
						"property": "duration"
					}
				},
				"options": [
					{
						"name": "4_20",
						"value": "4_20"
					},
					{
						"name": "any",
						"value": "any"
					},
					{
						"name": "long",
						"value": "long"
					},
					{
						"name": "medium",
						"value": "medium"
					},
					{
						"name": "over_20",
						"value": "over_20"
					},
					{
						"name": "short",
						"value": "short"
					},
					{
						"name": "under_4",
						"value": "under_4"
					}
				]
			},
			{
				"displayName": "Limit",
				"name": "limit",
				"type": "number",
				"default": 20,
				"description": "Max items to return (default 20, max 200). Flat 2 credits per call.",
				"routing": {
					"send": {
						"type": "query",
						"property": "limit"
					}
				},
				"typeOptions": {
					"minValue": 1,
					"maxValue": 200
				}
			},
			{
				"displayName": "Region",
				"name": "region",
				"type": "string",
				"default": "",
				"description": "ISO country code for localized results (default US).",
				"routing": {
					"send": {
						"type": "query",
						"property": "region"
					}
				}
			},
			{
				"displayName": "Sort By",
				"name": "sortBy",
				"type": "options",
				"default": "relevance",
				"description": "relevance | views (alias: popular→views). date and rating answer 400 SORT_NOT_SUPPORTED: YouTube no longer orders search by upload date (use uploadDate) or by rating. With type=shorts only relevance is supported.",
				"routing": {
					"send": {
						"type": "query",
						"property": "sortBy"
					}
				},
				"options": [
					{
						"name": "date",
						"value": "date"
					},
					{
						"name": "popular",
						"value": "popular"
					},
					{
						"name": "rating",
						"value": "rating"
					},
					{
						"name": "relevance",
						"value": "relevance"
					},
					{
						"name": "views",
						"value": "views"
					}
				]
			},
			{
				"displayName": "Type",
				"name": "type",
				"type": "options",
				"default": "all",
				"description": "all | videos | shorts | channels | playlists.",
				"routing": {
					"send": {
						"type": "query",
						"property": "type"
					}
				},
				"options": [
					{
						"name": "all",
						"value": "all"
					},
					{
						"name": "channel",
						"value": "channel"
					},
					{
						"name": "channels",
						"value": "channels"
					},
					{
						"name": "movie",
						"value": "movie"
					},
					{
						"name": "movies",
						"value": "movies"
					},
					{
						"name": "playlist",
						"value": "playlist"
					},
					{
						"name": "playlists",
						"value": "playlists"
					},
					{
						"name": "short",
						"value": "short"
					},
					{
						"name": "shorts",
						"value": "shorts"
					},
					{
						"name": "video",
						"value": "video"
					},
					{
						"name": "videos",
						"value": "videos"
					}
				]
			},
			{
				"displayName": "Upload Date",
				"name": "uploadDate",
				"type": "options",
				"default": "any",
				"description": "any | today | this_week | this_month | this_year.",
				"routing": {
					"send": {
						"type": "query",
						"property": "uploadDate"
					}
				},
				"options": [
					{
						"name": "any",
						"value": "any"
					},
					{
						"name": "hour",
						"value": "hour"
					},
					{
						"name": "month",
						"value": "month"
					},
					{
						"name": "this_month",
						"value": "this_month"
					},
					{
						"name": "this_week",
						"value": "this_week"
					},
					{
						"name": "this_year",
						"value": "this_year"
					},
					{
						"name": "today",
						"value": "today"
					},
					{
						"name": "week",
						"value": "week"
					},
					{
						"name": "year",
						"value": "year"
					}
				]
			}
		]
	},
	{
		"displayName": "URL",
		"name": "url",
		"type": "string",
		"default": "",
		"description": "YouTube channel URL, @handle, bare handle, or UC... channel ID, e.g. https://youtube.com/@handle or @mkbhd. The URL platform must match this endpoint's platform. Do not pass cross-platform URLs, e.g. YouTube to TikTok, Instagram to Facebook, LinkedIn to X/Twitter, or Pinterest to Rumble.",
		"routing": {
			"send": {
				"type": "query",
				"property": "url"
			}
		},
		"displayOptions": {
			"show": {
				"resource": [
					"youtube"
				],
				"operation": [
					"youtube_channel_videos"
				]
			}
		},
		"placeholder": "e.g. https://youtube.com/@handle",
		"required": true
	},
	{
		"displayName": "Options",
		"name": "options",
		"type": "collection",
		"placeholder": "Add Option",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"youtube"
				],
				"operation": [
					"youtube_channel_videos"
				]
			}
		},
		"options": [
			{
				"displayName": "Cache",
				"name": "cache",
				"type": "boolean",
				"default": false,
				"description": "Whether to serve the result from the 24h response cache (0 credits on a hit). When off, every call fetches fresh data.",
				"routing": {
					"send": {
						"type": "query",
						"property": "cache"
					}
				}
			},
			{
				"displayName": "Cursor",
				"name": "cursor",
				"type": "string",
				"default": "",
				"description": "Pagination cursor. Leave empty for the first page; then pass the nextCursor value returned in the previous response.",
				"routing": {
					"send": {
						"type": "query",
						"property": "cursor"
					}
				}
			},
			{
				"displayName": "Fast",
				"name": "fast",
				"type": "boolean",
				"default": false,
				"description": "Whether to use the YouTube RSS feed for faster results with less detailed metadata. Leave off when viewCount and duration quality matter.",
				"routing": {
					"send": {
						"type": "query",
						"property": "fast"
					}
				}
			},
			{
				"displayName": "Limit",
				"name": "limit",
				"type": "number",
				"default": 20,
				"description": "Max items to return (default 20, max 200). Flat 2 credits per call.",
				"routing": {
					"send": {
						"type": "query",
						"property": "limit"
					}
				},
				"typeOptions": {
					"minValue": 1,
					"maxValue": 200
				}
			}
		]
	},
	{
		"displayName": "URL",
		"name": "url",
		"type": "string",
		"default": "",
		"description": "YouTube playlist URL, e.g. https://youtube.com/playlist?list=ID. The URL platform must match this endpoint's platform. Do not pass cross-platform URLs, e.g. YouTube to TikTok, Instagram to Facebook, LinkedIn to X/Twitter, or Pinterest to Rumble.",
		"routing": {
			"send": {
				"type": "query",
				"property": "url"
			}
		},
		"displayOptions": {
			"show": {
				"resource": [
					"youtube"
				],
				"operation": [
					"youtube_playlist"
				]
			}
		},
		"placeholder": "e.g. https://youtube.com/playlist?list=ID",
		"required": true
	},
	{
		"displayName": "Options",
		"name": "options",
		"type": "collection",
		"placeholder": "Add Option",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"youtube"
				],
				"operation": [
					"youtube_playlist"
				]
			}
		},
		"options": [
			{
				"displayName": "Cache",
				"name": "cache",
				"type": "boolean",
				"default": false,
				"description": "Whether to serve the result from the 24h response cache (0 credits on a hit). When off, every call fetches fresh data.",
				"routing": {
					"send": {
						"type": "query",
						"property": "cache"
					}
				}
			}
		]
	},
	{
		"displayName": "URL",
		"name": "url",
		"type": "string",
		"default": "",
		"description": "YouTube channel URL, @handle, bare handle, or UC... channel ID, e.g. https://youtube.com/@handle or @mkbhd. The URL platform must match this endpoint's platform. Do not pass cross-platform URLs, e.g. YouTube to TikTok, Instagram to Facebook, LinkedIn to X/Twitter, or Pinterest to Rumble.",
		"routing": {
			"send": {
				"type": "query",
				"property": "url"
			}
		},
		"displayOptions": {
			"show": {
				"resource": [
					"youtube"
				],
				"operation": [
					"youtube_channel_playlists"
				]
			}
		},
		"placeholder": "e.g. https://youtube.com/@handle",
		"required": true
	},
	{
		"displayName": "Options",
		"name": "options",
		"type": "collection",
		"placeholder": "Add Option",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"youtube"
				],
				"operation": [
					"youtube_channel_playlists"
				]
			}
		},
		"options": [
			{
				"displayName": "Cache",
				"name": "cache",
				"type": "boolean",
				"default": false,
				"description": "Whether to serve the result from the 24h response cache (0 credits on a hit). When off, every call fetches fresh data.",
				"routing": {
					"send": {
						"type": "query",
						"property": "cache"
					}
				}
			},
			{
				"displayName": "Cursor",
				"name": "cursor",
				"type": "string",
				"default": "",
				"description": "Pagination cursor. Leave empty for the first page; then pass the nextCursor value returned in the previous response.",
				"routing": {
					"send": {
						"type": "query",
						"property": "cursor"
					}
				}
			},
			{
				"displayName": "Limit",
				"name": "limit",
				"type": "number",
				"default": 20,
				"description": "Max items to return (default 20, max 200). Flat 2 credits per call.",
				"routing": {
					"send": {
						"type": "query",
						"property": "limit"
					}
				},
				"typeOptions": {
					"minValue": 1,
					"maxValue": 200
				}
			}
		]
	},
	{
		"displayName": "URL",
		"name": "url",
		"type": "string",
		"default": "",
		"description": "YouTube channel URL, @handle, bare handle, or UC... channel ID, e.g. https://youtube.com/@handle or @mkbhd. The URL platform must match this endpoint's platform. Do not pass cross-platform URLs, e.g. YouTube to TikTok, Instagram to Facebook, LinkedIn to X/Twitter, or Pinterest to Rumble.",
		"routing": {
			"send": {
				"type": "query",
				"property": "url"
			}
		},
		"displayOptions": {
			"show": {
				"resource": [
					"youtube"
				],
				"operation": [
					"youtube_community_posts"
				]
			}
		},
		"placeholder": "e.g. https://youtube.com/@handle",
		"required": true
	},
	{
		"displayName": "Options",
		"name": "options",
		"type": "collection",
		"placeholder": "Add Option",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"youtube"
				],
				"operation": [
					"youtube_community_posts"
				]
			}
		},
		"options": [
			{
				"displayName": "Cache",
				"name": "cache",
				"type": "boolean",
				"default": false,
				"description": "Whether to serve the result from the 24h response cache (0 credits on a hit). When off, every call fetches fresh data.",
				"routing": {
					"send": {
						"type": "query",
						"property": "cache"
					}
				}
			},
			{
				"displayName": "Cursor",
				"name": "cursor",
				"type": "string",
				"default": "",
				"description": "Pagination cursor. Leave empty for the first page; then pass the nextCursor value returned in the previous response.",
				"routing": {
					"send": {
						"type": "query",
						"property": "cursor"
					}
				}
			},
			{
				"displayName": "Limit",
				"name": "limit",
				"type": "number",
				"default": 20,
				"description": "Max items to return (default 20, max 200). Flat 1 credit per call.",
				"routing": {
					"send": {
						"type": "query",
						"property": "limit"
					}
				},
				"typeOptions": {
					"minValue": 1,
					"maxValue": 200
				}
			}
		]
	},
	{
		"displayName": "URL",
		"name": "url",
		"type": "string",
		"default": "",
		"description": "Public TikTok video or photo-carousel URL, e.g. https://www.tiktok.com/@khaby.lame/video/7646812028874673439 or https://www.tiktok.com/@user/photo/ID (the format TikTok uses for photo posts). Not a YouTube/Instagram/Facebook URL. The URL platform must match this endpoint's platform. Do not pass cross-platform URLs, e.g. YouTube to TikTok, Instagram to Facebook, LinkedIn to X/Twitter, or Pinterest to Rumble.",
		"routing": {
			"send": {
				"type": "query",
				"property": "url"
			}
		},
		"displayOptions": {
			"show": {
				"resource": [
					"tiktok"
				],
				"operation": [
					"tiktok_transcript"
				]
			}
		},
		"placeholder": "e.g. https://www.tiktok.com/@khaby.lame/video/7646812028874673439",
		"required": true
	},
	{
		"displayName": "Options",
		"name": "options",
		"type": "collection",
		"placeholder": "Add Option",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"tiktok"
				],
				"operation": [
					"tiktok_transcript"
				]
			}
		},
		"options": [
			{
				"displayName": "Cache",
				"name": "cache",
				"type": "boolean",
				"default": true,
				"description": "Whether to serve the result from the 24h response cache (0 credits on a hit). When off, every call fetches fresh data.",
				"routing": {
					"send": {
						"type": "query",
						"property": "cache"
					}
				}
			},
			{
				"displayName": "Language",
				"name": "language",
				"type": "string",
				"default": "",
				"description": "Preferred caption language as an ISO code, e.g. \"en\". Defaults to auto-detect.",
				"routing": {
					"send": {
						"type": "query",
						"property": "language"
					}
				}
			}
		]
	},
	{
		"displayName": "URL",
		"name": "url",
		"type": "string",
		"default": "",
		"description": "Public TikTok video or photo-carousel URL, e.g. https://www.tiktok.com/@khaby.lame/video/7646812028874673439 or https://www.tiktok.com/@user/photo/ID (the format TikTok uses for photo posts). Not a YouTube/Instagram/Facebook URL. The URL platform must match this endpoint's platform. Do not pass cross-platform URLs, e.g. YouTube to TikTok, Instagram to Facebook, LinkedIn to X/Twitter, or Pinterest to Rumble.",
		"routing": {
			"send": {
				"type": "query",
				"property": "url"
			}
		},
		"displayOptions": {
			"show": {
				"resource": [
					"tiktok"
				],
				"operation": [
					"tiktok_comments"
				]
			}
		},
		"placeholder": "e.g. https://www.tiktok.com/@khaby.lame/video/7646812028874673439",
		"required": true
	},
	{
		"displayName": "Options",
		"name": "options",
		"type": "collection",
		"placeholder": "Add Option",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"tiktok"
				],
				"operation": [
					"tiktok_comments"
				]
			}
		},
		"options": [
			{
				"displayName": "Cache",
				"name": "cache",
				"type": "boolean",
				"default": false,
				"description": "Whether to serve the result from the 24h response cache (0 credits on a hit). When off, every call fetches fresh data.",
				"routing": {
					"send": {
						"type": "query",
						"property": "cache"
					}
				}
			},
			{
				"displayName": "Cursor",
				"name": "cursor",
				"type": "string",
				"default": "",
				"description": "Pagination cursor. Leave empty for the first page; then pass the nextCursor value returned in the previous response (a numeric offset, e.g. 50). A null nextCursor means the end of the comments.",
				"routing": {
					"send": {
						"type": "query",
						"property": "cursor"
					}
				}
			},
			{
				"displayName": "Limit",
				"name": "limit",
				"type": "number",
				"default": 50,
				"description": "Max items to return (default 50, max 500). Flat 2 credits per call.",
				"routing": {
					"send": {
						"type": "query",
						"property": "limit"
					}
				},
				"typeOptions": {
					"minValue": 1,
					"maxValue": 500
				}
			}
		]
	},
	{
		"displayName": "URL",
		"name": "url",
		"type": "string",
		"default": "",
		"description": "Public TikTok video or photo-carousel URL, e.g. https://www.tiktok.com/@khaby.lame/video/7646812028874673439 or https://www.tiktok.com/@user/photo/ID (the format TikTok uses for photo posts). Not a YouTube/Instagram/Facebook URL. The URL platform must match this endpoint's platform. Do not pass cross-platform URLs, e.g. YouTube to TikTok, Instagram to Facebook, LinkedIn to X/Twitter, or Pinterest to Rumble.",
		"routing": {
			"send": {
				"type": "query",
				"property": "url"
			}
		},
		"displayOptions": {
			"show": {
				"resource": [
					"tiktok"
				],
				"operation": [
					"tiktok_comment_replies"
				]
			}
		},
		"placeholder": "e.g. https://www.tiktok.com/@khaby.lame/video/7646812028874673439",
		"required": true
	},
	{
		"displayName": "Comment ID",
		"name": "commentId",
		"type": "string",
		"default": "",
		"description": "ID of the parent (top-level) comment to fetch replies for — from the comments endpoint. Legacy alias: comment_id.",
		"routing": {
			"send": {
				"type": "query",
				"property": "commentId"
			}
		},
		"displayOptions": {
			"show": {
				"resource": [
					"tiktok"
				],
				"operation": [
					"tiktok_comment_replies"
				]
			}
		},
		"required": true
	},
	{
		"displayName": "Options",
		"name": "options",
		"type": "collection",
		"placeholder": "Add Option",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"tiktok"
				],
				"operation": [
					"tiktok_comment_replies"
				]
			}
		},
		"options": [
			{
				"displayName": "Cache",
				"name": "cache",
				"type": "boolean",
				"default": false,
				"description": "Whether to serve the result from the 24h response cache (0 credits on a hit). When off, every call fetches fresh data.",
				"routing": {
					"send": {
						"type": "query",
						"property": "cache"
					}
				}
			},
			{
				"displayName": "Cursor",
				"name": "cursor",
				"type": "string",
				"default": "",
				"description": "Pagination cursor. Leave empty for the first page; then pass the nextCursor value from the previous response.",
				"routing": {
					"send": {
						"type": "query",
						"property": "cursor"
					}
				}
			},
			{
				"displayName": "Limit",
				"name": "limit",
				"type": "number",
				"default": 50,
				"description": "Max items to return (default 50, max 500). Flat 2 credits per call.",
				"routing": {
					"send": {
						"type": "query",
						"property": "limit"
					}
				},
				"typeOptions": {
					"minValue": 1,
					"maxValue": 500
				}
			}
		]
	},
	{
		"displayName": "URL",
		"name": "url",
		"type": "string",
		"default": "",
		"description": "TikTok profile URL, @handle, or username, e.g. https://tiktok.com/@username. Not a YouTube channel URL. The URL platform must match this endpoint's platform. Do not pass cross-platform URLs, e.g. YouTube to TikTok, Instagram to Facebook, LinkedIn to X/Twitter, or Pinterest to Rumble.",
		"routing": {
			"send": {
				"type": "query",
				"property": "url"
			}
		},
		"displayOptions": {
			"show": {
				"resource": [
					"tiktok"
				],
				"operation": [
					"tiktok_channel_details"
				]
			}
		},
		"placeholder": "e.g. https://tiktok.com/@username",
		"required": true
	},
	{
		"displayName": "Options",
		"name": "options",
		"type": "collection",
		"placeholder": "Add Option",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"tiktok"
				],
				"operation": [
					"tiktok_channel_details"
				]
			}
		},
		"options": [
			{
				"displayName": "Cache",
				"name": "cache",
				"type": "boolean",
				"default": false,
				"description": "Whether to serve the result from the 24h response cache (0 credits on a hit). When off, every call fetches fresh data.",
				"routing": {
					"send": {
						"type": "query",
						"property": "cache"
					}
				}
			},
			{
				"displayName": "Cache Max Age",
				"name": "cacheMaxAge",
				"type": "options",
				"default": "1d",
				"description": "Max age of a cached response: 1d, 3d, 7d, 14d, or 30d. When set, enables caching with that TTL.",
				"routing": {
					"send": {
						"type": "query",
						"property": "cacheMaxAge"
					}
				},
				"options": [
					{
						"name": "14d",
						"value": "14d"
					},
					{
						"name": "1d",
						"value": "1d"
					},
					{
						"name": "30d",
						"value": "30d"
					},
					{
						"name": "3d",
						"value": "3d"
					},
					{
						"name": "7d",
						"value": "7d"
					}
				]
			},
			{
				"displayName": "Raw",
				"name": "raw",
				"type": "boolean",
				"default": false,
				"description": "Whether to include TikTok's raw user data under raw, plus createTimeUnix (unix twin of createTime). Off by default: curated fields only.",
				"routing": {
					"send": {
						"type": "query",
						"property": "raw"
					}
				}
			}
		]
	},
	{
		"displayName": "URL",
		"name": "url",
		"type": "string",
		"default": "",
		"description": "TikTok music/sound URL, e.g. https://tiktok.com/music/name-ID. The URL platform must match this endpoint's platform. Do not pass cross-platform URLs, e.g. YouTube to TikTok, Instagram to Facebook, LinkedIn to X/Twitter, or Pinterest to Rumble.",
		"routing": {
			"send": {
				"type": "query",
				"property": "url"
			}
		},
		"displayOptions": {
			"show": {
				"resource": [
					"tiktok"
				],
				"operation": [
					"tiktok_music_posts"
				]
			}
		},
		"placeholder": "e.g. https://tiktok.com/music/name-ID",
		"required": true
	},
	{
		"displayName": "Options",
		"name": "options",
		"type": "collection",
		"placeholder": "Add Option",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"tiktok"
				],
				"operation": [
					"tiktok_music_posts"
				]
			}
		},
		"options": [
			{
				"displayName": "Brand",
				"name": "brand",
				"type": "string",
				"default": "",
				"description": "Optional: up to 5 brand names, comma-separated (e.g. Sephora,Fenty Beauty). Each named brand found in a post's tagged accounts, hashtags or caption words is added to that post's brandMentions. Matching ignores case and accents; a tagged account or hashtag counts when it is the brand or the brand plus a region or shopping word (sephora.de, #sephorahaul). Caption words cannot tell a brand that is also an everyday word (Dove, Apple, Target) from the word itself. Without it, brandMentions only lists brands named after a sponsor phrase. No extra credits.",
				"routing": {
					"send": {
						"type": "query",
						"property": "brand"
					}
				}
			},
			{
				"displayName": "Cache",
				"name": "cache",
				"type": "boolean",
				"default": false,
				"description": "Whether to serve the result from the 24h response cache (0 credits on a hit). When off, every call fetches fresh data.",
				"routing": {
					"send": {
						"type": "query",
						"property": "cache"
					}
				}
			},
			{
				"displayName": "Cursor",
				"name": "cursor",
				"type": "string",
				"default": "",
				"description": "Pagination cursor. Leave empty for the first page; then pass the nextCursor value returned in the previous response. hasMore is true only when nextCursor is present.",
				"routing": {
					"send": {
						"type": "query",
						"property": "cursor"
					}
				}
			},
			{
				"displayName": "Limit",
				"name": "limit",
				"type": "number",
				"default": 20,
				"description": "Most videos to return (default 20, 1–50; outside that range is a 400). TikTok serves this feed in short pages, so a call can return fewer than limit with a nextCursor to continue. Flat 2 credits per call.",
				"routing": {
					"send": {
						"type": "query",
						"property": "limit"
					}
				}
			}
		]
	},
	{
		"displayName": "Search Query",
		"name": "q",
		"type": "string",
		"default": "",
		"description": "Seed keyword to expand into autocomplete suggestions, e.g. skincare.",
		"routing": {
			"send": {
				"type": "query",
				"property": "q"
			}
		},
		"displayOptions": {
			"show": {
				"resource": [
					"tiktok"
				],
				"operation": [
					"tiktok_search_suggestions"
				]
			}
		},
		"required": true
	},
	{
		"displayName": "Options",
		"name": "options",
		"type": "collection",
		"placeholder": "Add Option",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"tiktok"
				],
				"operation": [
					"tiktok_search_suggestions"
				]
			}
		},
		"options": [
			{
				"displayName": "Cache",
				"name": "cache",
				"type": "boolean",
				"default": false,
				"description": "Whether to serve the result from the 24h response cache (0 credits on a hit). When off, every call fetches fresh data.",
				"routing": {
					"send": {
						"type": "query",
						"property": "cache"
					}
				}
			},
			{
				"displayName": "Country",
				"name": "country",
				"type": "string",
				"default": "US",
				"description": "Two-letter ISO country code that localizes the suggestions to a market, e.g. US, GB, DE. Default US.",
				"routing": {
					"send": {
						"type": "query",
						"property": "country"
					}
				}
			},
			{
				"displayName": "Language",
				"name": "language",
				"type": "string",
				"default": "en-US",
				"description": "Interface language for the suggestions, e.g. en-US or de-DE. Default en-US.",
				"routing": {
					"send": {
						"type": "query",
						"property": "language"
					}
				}
			},
			{
				"displayName": "Limit",
				"name": "limit",
				"type": "number",
				"default": 20,
				"description": "Max items to return (default 20, max 100). Flat 2 credits per call.",
				"routing": {
					"send": {
						"type": "query",
						"property": "limit"
					}
				},
				"typeOptions": {
					"minValue": 1,
					"maxValue": 100
				}
			}
		]
	},
	{
		"displayName": "URL",
		"name": "url",
		"type": "string",
		"default": "",
		"description": "Public tweet URL, e.g. https://x.com/user/status/ID. The URL platform must match this endpoint's platform. Do not pass cross-platform URLs, e.g. YouTube to TikTok, Instagram to Facebook, LinkedIn to X/Twitter, or Pinterest to Rumble.",
		"routing": {
			"send": {
				"type": "query",
				"property": "url"
			}
		},
		"displayOptions": {
			"show": {
				"resource": [
					"twitter"
				],
				"operation": [
					"twitter_tweet_details"
				]
			}
		},
		"placeholder": "e.g. https://x.com/user/status/ID",
		"required": true
	},
	{
		"displayName": "Options",
		"name": "options",
		"type": "collection",
		"placeholder": "Add Option",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"twitter"
				],
				"operation": [
					"twitter_tweet_details"
				]
			}
		},
		"options": [
			{
				"displayName": "Cache",
				"name": "cache",
				"type": "boolean",
				"default": false,
				"description": "Whether to serve the result from the 24h response cache (0 credits on a hit). When off, every call fetches fresh data.",
				"routing": {
					"send": {
						"type": "query",
						"property": "cache"
					}
				}
			}
		]
	},
	{
		"displayName": "URL",
		"name": "url",
		"type": "string",
		"default": "",
		"description": "Twitter/X profile URL or @handle, e.g. https://x.com/username. The URL platform must match this endpoint's platform. Do not pass cross-platform URLs, e.g. YouTube to TikTok, Instagram to Facebook, LinkedIn to X/Twitter, or Pinterest to Rumble.",
		"routing": {
			"send": {
				"type": "query",
				"property": "url"
			}
		},
		"displayOptions": {
			"show": {
				"resource": [
					"twitter"
				],
				"operation": [
					"twitter_profile"
				]
			}
		},
		"placeholder": "e.g. https://x.com/username",
		"required": true
	},
	{
		"displayName": "Options",
		"name": "options",
		"type": "collection",
		"placeholder": "Add Option",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"twitter"
				],
				"operation": [
					"twitter_profile"
				]
			}
		},
		"options": [
			{
				"displayName": "Cache",
				"name": "cache",
				"type": "boolean",
				"default": false,
				"description": "Whether to serve the result from the 24h response cache (0 credits on a hit). When off, every call fetches fresh data.",
				"routing": {
					"send": {
						"type": "query",
						"property": "cache"
					}
				}
			},
			{
				"displayName": "Cache Max Age",
				"name": "cacheMaxAge",
				"type": "options",
				"default": "1d",
				"description": "Max age of a cached response: 1d, 3d, 7d, 14d, or 30d. When set, enables caching with that TTL.",
				"routing": {
					"send": {
						"type": "query",
						"property": "cacheMaxAge"
					}
				},
				"options": [
					{
						"name": "14d",
						"value": "14d"
					},
					{
						"name": "1d",
						"value": "1d"
					},
					{
						"name": "30d",
						"value": "30d"
					},
					{
						"name": "3d",
						"value": "3d"
					},
					{
						"name": "7d",
						"value": "7d"
					}
				]
			}
		]
	},
	{
		"displayName": "Search Query",
		"name": "q",
		"type": "string",
		"default": "",
		"description": "Brand, domain, or advertiser name (min 2 characters). Expanded + ranked so US prefers Inc. over SRL.",
		"routing": {
			"send": {
				"type": "query",
				"property": "q"
			}
		},
		"displayOptions": {
			"show": {
				"resource": [
					"google_ad_library"
				],
				"operation": [
					"google_ad_library_advertiser_search"
				]
			}
		},
		"required": true
	},
	{
		"displayName": "Options",
		"name": "options",
		"type": "collection",
		"placeholder": "Add Option",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"google_ad_library"
				],
				"operation": [
					"google_ad_library_advertiser_search"
				]
			}
		},
		"options": [
			{
				"displayName": "Cache",
				"name": "cache",
				"type": "boolean",
				"default": false,
				"description": "Whether to serve the result from the 24h response cache (0 credits on a hit). When off, every call fetches fresh data.",
				"routing": {
					"send": {
						"type": "query",
						"property": "cache"
					}
				}
			},
			{
				"displayName": "Country",
				"name": "country",
				"type": "string",
				"default": "US",
				"description": "Two-letter ISO country code used for ranking (e.g. US). Default US. Non-ISO codes are a definitive 400 INVALID_COUNTRY.",
				"routing": {
					"send": {
						"type": "query",
						"property": "country"
					}
				}
			},
			{
				"displayName": "Limit",
				"name": "limit",
				"type": "number",
				"default": 10,
				"description": "Max items to return (default 10, max 50). Flat 1 credit when results are returned; 0 credits when totalReturned is 0.",
				"routing": {
					"send": {
						"type": "query",
						"property": "limit"
					}
				},
				"typeOptions": {
					"minValue": 1,
					"maxValue": 50
				}
			}
		]
	},
	{
		"displayName": "Advertiser",
		"name": "advertiser",
		"type": "string",
		"default": "",
		"description": "Advertiser name, domain (e.g. nike.com), or Google advertiser ID (AR…). Prefer AR… from advertiser-search.",
		"routing": {
			"send": {
				"type": "query",
				"property": "advertiser"
			}
		},
		"displayOptions": {
			"show": {
				"resource": [
					"google_ad_library"
				],
				"operation": [
					"google_ad_library_company_ads"
				]
			}
		},
		"required": true
	},
	{
		"displayName": "Options",
		"name": "options",
		"type": "collection",
		"placeholder": "Add Option",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"google_ad_library"
				],
				"operation": [
					"google_ad_library_company_ads"
				]
			}
		},
		"options": [
			{
				"displayName": "Cache",
				"name": "cache",
				"type": "boolean",
				"default": false,
				"description": "Whether to serve the result from the 24h response cache (0 credits on a hit). When off, every call fetches fresh data.",
				"routing": {
					"send": {
						"type": "query",
						"property": "cache"
					}
				}
			},
			{
				"displayName": "Country",
				"name": "country",
				"type": "string",
				"default": "US",
				"description": "Two-letter ISO country / region code (soft filter). Default US. Alias: region. Non-ISO codes are a definitive 400 INVALID_COUNTRY.",
				"routing": {
					"send": {
						"type": "query",
						"property": "country"
					}
				}
			},
			{
				"displayName": "Cursor",
				"name": "cursor",
				"type": "string",
				"default": "",
				"description": "Pagination cursor from nextCursor.",
				"routing": {
					"send": {
						"type": "query",
						"property": "cursor"
					}
				}
			},
			{
				"displayName": "End Date",
				"name": "end_date",
				"type": "string",
				"default": "",
				"description": "YYYY-MM-DD — keep creatives whose shown window overlaps this end.",
				"routing": {
					"send": {
						"type": "query",
						"property": "end_date"
					}
				}
			},
			{
				"displayName": "Limit",
				"name": "limit",
				"type": "number",
				"default": 20,
				"description": "Max items to return (default 20, max 200). Flat 2 credits when results are returned; 0 credits when totalReturned is 0.",
				"routing": {
					"send": {
						"type": "query",
						"property": "limit"
					}
				},
				"typeOptions": {
					"minValue": 1,
					"maxValue": 200
				}
			},
			{
				"displayName": "Region",
				"name": "region",
				"type": "string",
				"default": "",
				"description": "Alias for country.",
				"routing": {
					"send": {
						"type": "query",
						"property": "region"
					}
				}
			},
			{
				"displayName": "Sort",
				"name": "sort",
				"type": "options",
				"default": "last_shown",
				"description": "Client-side sort: last_shown (recent activity first) or first_shown. Default is ATC order.",
				"routing": {
					"send": {
						"type": "query",
						"property": "sort"
					}
				},
				"options": [
					{
						"name": "first_shown",
						"value": "first_shown"
					},
					{
						"name": "last_shown",
						"value": "last_shown"
					}
				]
			},
			{
				"displayName": "Start Date",
				"name": "start_date",
				"type": "string",
				"default": "",
				"description": "YYYY-MM-DD — keep creatives whose shown window overlaps this start.",
				"routing": {
					"send": {
						"type": "query",
						"property": "start_date"
					}
				}
			},
			{
				"displayName": "Topic",
				"name": "topic",
				"type": "string",
				"default": "all",
				"description": "Only \"all\" is supported (commercial ATC). Google publishes spend and impression ranges only for election ads; commercial advertisers omit both. isActive is true when lastShown is within 7 UTC days.",
				"routing": {
					"send": {
						"type": "query",
						"property": "topic"
					}
				}
			}
		]
	},
	{
		"displayName": "Creative ID",
		"name": "creative_id",
		"type": "string",
		"default": "",
		"description": "Google Ads Transparency URL containing AR... advertiser and CR... creative IDs. A creative that does not exist under the advertiser is a definitive 404 AD_NOT_FOUND (Google answered) — 503 is reserved for actual transport failures.",
		"routing": {
			"send": {
				"type": "query",
				"property": "creative_id"
			}
		},
		"displayOptions": {
			"show": {
				"resource": [
					"google_ad_library"
				],
				"operation": [
					"google_ad_library_ad_details"
				]
			}
		},
		"required": true
	},
	{
		"displayName": "Options",
		"name": "options",
		"type": "collection",
		"placeholder": "Add Option",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"google_ad_library"
				],
				"operation": [
					"google_ad_library_ad_details"
				]
			}
		},
		"options": [
			{
				"displayName": "Cache",
				"name": "cache",
				"type": "boolean",
				"default": false,
				"description": "Whether to serve the result from the 24h response cache (0 credits on a hit). When off, every call fetches fresh data.",
				"routing": {
					"send": {
						"type": "query",
						"property": "cache"
					}
				}
			},
			{
				"displayName": "Country",
				"name": "country",
				"type": "string",
				"default": "US",
				"description": "Two-letter ISO country code. Default US. Non-ISO codes are a definitive 400 INVALID_COUNTRY.",
				"routing": {
					"send": {
						"type": "query",
						"property": "country"
					}
				}
			}
		]
	}
];

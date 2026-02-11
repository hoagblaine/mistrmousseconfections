// netlify/functions/instagram.js
// Fetches recent Instagram posts via the Instagram Graph API
//
// SETUP:
// 1. Create a Facebook Developer App at https://developers.facebook.com
// 2. Add "Instagram Graph API" product
// 3. Generate a long-lived access token (valid 60 days)
// 4. Set these environment variables in Netlify Dashboard → Site Settings → Environment:
//    - INSTAGRAM_ACCESS_TOKEN  = your long-lived token
//    - INSTAGRAM_USER_ID       = your Instagram Business/Creator account ID
//
// TOKEN REFRESH:
// Long-lived tokens expire after 60 days. To auto-refresh, set up a scheduled
// Netlify function or cron job that calls:
//   GET https://graph.instagram.com/refresh_access_token
//     ?grant_type=ig_refresh_token
//     &access_token={current_token}
// and updates the env var via Netlify API.

const CACHE_TTL = 3600; // 1 hour in seconds
let cachedData = null;
let cacheTimestamp = 0;

export default async (req) => {
  // Only allow GET
  if (req.method !== "GET") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { "Content-Type": "application/json" },
    });
  }

  const TOKEN = process.env.INSTAGRAM_ACCESS_TOKEN;
  const USER_ID = process.env.INSTAGRAM_USER_ID;

  if (!TOKEN || !USER_ID) {
    return new Response(
      JSON.stringify({
        error: "Instagram API not configured",
        message: "Set INSTAGRAM_ACCESS_TOKEN and INSTAGRAM_USER_ID in Netlify environment variables.",
      }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
      }
    );
  }

  // Return cached data if still fresh
  const now = Math.floor(Date.now() / 1000);
  if (cachedData && now - cacheTimestamp < CACHE_TTL) {
    return new Response(JSON.stringify(cachedData), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": `public, max-age=${CACHE_TTL}`,
        "X-Cache": "HIT",
      },
    });
  }

  try {
    // Fetch recent media from Instagram Graph API
    // Fields: id, caption, media_type, media_url, thumbnail_url, permalink, timestamp
    const url = new URL(`https://graph.instagram.com/${USER_ID}/media`);
    url.searchParams.set("fields", "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp");
    url.searchParams.set("limit", "12");
    url.searchParams.set("access_token", TOKEN);

    const response = await fetch(url.toString());

    if (!response.ok) {
      const errBody = await response.text();
      console.error("Instagram API error:", response.status, errBody);
      return new Response(
        JSON.stringify({
          error: "Instagram API request failed",
          status: response.status,
        }),
        {
          status: 502,
          headers: {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
          },
        }
      );
    }

    const data = await response.json();

    // Filter to only IMAGE and CAROUSEL_ALBUM (skip VIDEO for gallery)
    // and reshape for the frontend
    const posts = (data.data || [])
      .filter((post) => post.media_type === "IMAGE" || post.media_type === "CAROUSEL_ALBUM")
      .slice(0, 9)
      .map((post) => ({
        id: post.id,
        image: post.media_url,
        thumbnail: post.thumbnail_url || post.media_url,
        caption: post.caption || "",
        permalink: post.permalink,
        timestamp: post.timestamp,
        type: post.media_type,
      }));

    const result = { posts, fetchedAt: new Date().toISOString() };

    // Update cache
    cachedData = result;
    cacheTimestamp = now;

    return new Response(JSON.stringify(result), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": `public, max-age=${CACHE_TTL}`,
        "X-Cache": "MISS",
      },
    });
  } catch (err) {
    console.error("Instagram function error:", err);
    return new Response(
      JSON.stringify({ error: "Internal server error", message: err.message }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
      }
    );
  }
};

export const config = {
  path: "/.netlify/functions/instagram",
};

import { NextResponse } from "next/server";

// Fallback track when Spotify API credentials are not configured or when the user is offline
const FALLBACK_TRACK = {
  isPlaying: false,
  status: "RECENTLY PLAYED",
  title: "Starboy",
  artist: "The Weeknd, Daft Punk",
  album: "Starboy",
  albumImageUrl: "https://i.scdn.co/image/ab67616d0000b2734718e2b124f79258be7bc452",
  songUrl: "https://open.spotify.com/track/7MXVkk9YM5IZxh0wAE26QA",
  userProfileUrl: "https://open.spotify.com/user/31chle3ynmwbrvceefn5t22icm5y",
};

const client_id = process.env.SPOTIFY_CLIENT_ID;
const client_secret = process.env.SPOTIFY_CLIENT_SECRET;
const refresh_token = process.env.SPOTIFY_REFRESH_TOKEN;

const basic = client_id && client_secret
  ? Buffer.from(`${client_id}:${client_secret}`).toString("base64")
  : "";

const NOW_PLAYING_ENDPOINT = "https://api.spotify.com/v1/me/player/currently-playing";
const RECENTLY_PLAYED_ENDPOINT = "https://api.spotify.com/v1/me/player/recently-played?limit=1";
const TOKEN_ENDPOINT = "https://accounts.spotify.com/api/token";

async function getAccessToken() {
  if (!refresh_token || !basic) return null;

  try {
    const response = await fetch(TOKEN_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Basic ${basic}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        grant_type: "refresh_token",
        refresh_token,
      }),
      cache: "no-store",
    });

    if (!response.ok) return null;
    return response.json();
  } catch {
    return null;
  }
}

export async function GET() {
  try {
    const tokenData = await getAccessToken();

    if (!tokenData || !tokenData.access_token) {
      return NextResponse.json(FALLBACK_TRACK, {
        headers: {
          "Cache-Control": "public, s-maxage=30, stale-while-revalidate=15",
        },
      });
    }

    const { access_token } = tokenData;

    // 1. First, check if currently playing
    const nowPlayingRes = await fetch(NOW_PLAYING_ENDPOINT, {
      headers: {
        Authorization: `Bearer ${access_token}`,
      },
      cache: "no-store",
    });

    if (nowPlayingRes.status === 200) {
      const song = await nowPlayingRes.json();
      if (song && song.item) {
        const isPlaying = song.is_playing;
        const title = song.item.name;
        const artist = song.item.artists?.map((_artist: { name: string }) => _artist.name).join(", ");
        const album = song.item.album?.name;
        const albumImageUrl = song.item.album?.images?.[0]?.url || song.item.album?.images?.[1]?.url;
        const songUrl = song.item.external_urls?.spotify;

        return NextResponse.json({
          isPlaying,
          status: isPlaying ? "NOW PLAYING" : "RECENTLY PLAYED",
          title,
          artist,
          album,
          albumImageUrl,
          songUrl,
          userProfileUrl: "https://open.spotify.com/user/31chle3ynmwbrvceefn5t22icm5y",
        });
      }
    }

    // 2. If nothing currently playing, fetch recently played
    const recentlyPlayedRes = await fetch(RECENTLY_PLAYED_ENDPOINT, {
      headers: {
        Authorization: `Bearer ${access_token}`,
      },
      cache: "no-store",
    });

    if (recentlyPlayedRes.status === 200) {
      const data = await recentlyPlayedRes.json();
      const recent = data?.items?.[0]?.track;
      if (recent) {
        const title = recent.name;
        const artist = recent.artists?.map((_artist: { name: string }) => _artist.name).join(", ");
        const album = recent.album?.name;
        const albumImageUrl = recent.album?.images?.[0]?.url || recent.album?.images?.[1]?.url;
        const songUrl = recent.external_urls?.spotify;

        return NextResponse.json({
          isPlaying: false,
          status: "RECENTLY PLAYED",
          title,
          artist,
          album,
          albumImageUrl,
          songUrl,
          userProfileUrl: "https://open.spotify.com/user/31chle3ynmwbrvceefn5t22icm5y",
        });
      }
    }

    return NextResponse.json(FALLBACK_TRACK);
  } catch {
    return NextResponse.json(FALLBACK_TRACK);
  }
}

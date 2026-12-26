import { leetcodeUsername } from "../../src/data/portfolio.js";

const LEETCODE_GRAPHQL_URL = "https://leetcode.com/graphql/";
const QUERY = `
  query PortfolioLeetCodeStats($username: String!) {
    matchedUser(username: $username) {
      username
      submitStats {
        acSubmissionNum {
          difficulty
          count
          submissions
        }
      }
      badges {
        id
        displayName
        icon
        creationDate
      }
      activeBadge {
        displayName
        icon
        creationDate
      }
    }
    userContestRanking(username: $username) {
      rating
    }
    userContestRankingHistory(username: $username) {
      attended
      rating
    }
  }
`;

function jsonResponse(statusCode, payload, cache = "no-store") {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": cache,
    },
    body: JSON.stringify(payload),
  };
}

function countFor(submissions, difficulty, field) {
  const record = submissions.find(
    (item) => item.difficulty.toLowerCase() === difficulty.toLowerCase(),
  );
  const value = record?.[field];
  if (!Number.isInteger(value) || value < 0) {
    throw new Error(`LeetCode did not return a valid ${difficulty} ${field} value.`);
  }
  return value;
}

function normalizeBadge(badge) {
  if (
    !badge ||
    typeof badge.displayName !== "string" ||
    typeof badge.icon !== "string" ||
    !badge.icon
  ) {
    throw new Error("LeetCode returned an invalid badge.");
  }

  const icon = new URL(badge.icon, "https://leetcode.com");
  if (
    icon.protocol !== "https:" ||
    !["leetcode.com", "assets.leetcode.com"].includes(icon.hostname)
  ) {
    throw new Error("LeetCode returned an unsupported badge image URL.");
  }

  return {
    id: String(badge.id || badge.displayName),
    displayName: badge.displayName,
    icon: icon.href,
    creationDate: badge.creationDate || null,
  };
}

export async function handler(event) {
  if (event.httpMethod !== "GET") {
    return {
      ...jsonResponse(405, { error: "Only GET requests are supported." }),
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
        Allow: "GET",
      },
    };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch(LEETCODE_GRAPHQL_URL, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Origin: "https://leetcode.com",
        Referer: "https://leetcode.com/",
      },
      body: JSON.stringify({
        query: QUERY,
        variables: { username: leetcodeUsername },
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`LeetCode returned HTTP ${response.status}.`);
    }

    const result = await response.json();
    if (result.errors?.length) {
      throw new Error(result.errors.map((error) => error.message).join("; "));
    }

    const user = result.data?.matchedUser;
    if (!user || user.username.toLowerCase() !== leetcodeUsername.toLowerCase()) {
      return jsonResponse(404, { error: "LeetCode profile was not found." });
    }

    const submissions = user.submitStats?.acSubmissionNum;
    if (!Array.isArray(submissions)) {
      throw new Error("LeetCode did not return submission statistics.");
    }

    const easy = countFor(submissions, "Easy", "count");
    const medium = countFor(submissions, "Medium", "count");
    const hard = countFor(submissions, "Hard", "count");
    const solved = countFor(submissions, "All", "count");
    const acceptedSubmissions = countFor(submissions, "All", "submissions");
    const badges = (user.badges || []).map(normalizeBadge);
    const activeBadge = user.activeBadge ? normalizeBadge(user.activeBadge) : null;
    const ratings = (result.data.userContestRankingHistory || [])
      .filter((entry) => entry.attended && Number.isFinite(entry.rating))
      .map((entry) => entry.rating);
    const currentRating = result.data.userContestRanking?.rating || 0;

    return jsonResponse(
      200,
      {
        username: user.username,
        updatedAt: new Date().toISOString(),
        stats: {
          solved,
          easy,
          medium,
          hard,
          currentRating: Math.round(currentRating),
          peakRating: Math.round(Math.max(0, ...ratings)),
          acceptedSubmissions,
        },
        badges,
        activeBadge,
      },
      "public, max-age=0, s-maxage=600, stale-while-revalidate=3600",
    );
  } catch (error) {
    console.error("LeetCode stats request failed.", error);
    return jsonResponse(502, { error: "Unable to retrieve live LeetCode stats." });
  } finally {
    clearTimeout(timeout);
  }
}

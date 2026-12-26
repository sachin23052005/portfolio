import { useCallback, useEffect, useState } from "react";

const REFRESH_INTERVAL = 30 * 60 * 1000;

function readStats(value) {
  const fields = [
    "solved",
    "easy",
    "medium",
    "hard",
    "currentRating",
    "peakRating",
    "acceptedSubmissions",
  ];
  if (
    !value ||
    fields.some(
      (field) =>
        !Number.isFinite(value[field]) ||
        value[field] < 0,
    ) ||
    value.solved !== value.easy + value.medium + value.hard ||
    value.acceptedSubmissions < value.solved
  ) {
    throw new Error("The LeetCode stats response has an invalid shape.");
  }
  return value;
}

function readBadge(value) {
  if (
    !value ||
    typeof value.id !== "string" ||
    typeof value.displayName !== "string" ||
    typeof value.icon !== "string"
  ) {
    throw new Error("The LeetCode badges response has an invalid shape.");
  }
  const icon = new URL(value.icon);
  if (
    icon.protocol !== "https:" ||
    !["leetcode.com", "assets.leetcode.com"].includes(icon.hostname)
  ) {
    throw new Error("The LeetCode badges response contains an unsupported image URL.");
  }
  return { ...value, icon: icon.href };
}

export default function useLeetCodeStats(fallbackStats) {
  const [stats, setStats] = useState(fallbackStats);
  const [badges, setBadges] = useState(fallbackStats.badges || []);
  const [activeBadge, setActiveBadge] = useState(fallbackStats.activeBadge || null);
  const [status, setStatus] = useState("loading");
  const [updatedAt, setUpdatedAt] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const refresh = useCallback(() => {
    setStatus("loading");
    setRefreshKey((key) => key + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadStats() {
      try {
        const response = await fetch("/.netlify/functions/leetcode-stats", {
          cache: "no-store",
          signal: controller.signal,
        });
        const payload = await response.json();
        if (!response.ok) {
          throw new Error(payload.error || `Stats request failed (${response.status}).`);
        }
        const nextStats = readStats(payload.stats);
        if (!Array.isArray(payload.badges)) {
          throw new Error("The LeetCode badges response is missing.");
        }
        const nextBadges = payload.badges.map(readBadge);
        const nextActiveBadge = payload.activeBadge
          ? readBadge(payload.activeBadge)
          : null;
        const timestamp = new Date(payload.updatedAt);
        if (!Number.isFinite(timestamp.getTime())) {
          throw new Error("The LeetCode stats response has an invalid timestamp.");
        }
        setStats(nextStats);
        setBadges(nextBadges);
        setActiveBadge(nextActiveBadge);
        setUpdatedAt(timestamp.toISOString());
        setStatus("live");
      } catch (error) {
        if (controller.signal.aborted) return;
        console.error("Unable to update LeetCode stats.", error);
        setStatus("error");
      }
    }

    loadStats();
    return () => controller.abort();
  }, [refreshKey]);

  useEffect(() => {
    const interval = window.setInterval(
      () => setRefreshKey((key) => key + 1),
      REFRESH_INTERVAL,
    );
    return () => window.clearInterval(interval);
  }, []);

  return { stats, badges, activeBadge, status, updatedAt, refresh };
}

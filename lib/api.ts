export async function fetchLiveScores() {
  const response = await fetch("/api/live", {
    method: "GET",
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch from Internal API: ${response.statusText}`);
  }

  return response.json();
}

export async function fetchTransfers() {
  const response = await fetch("/api/transfers", {
    method: "GET",
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch transfers: ${response.statusText}`);
  }

  return response.json();
}

export async function fetchStats() {
  const response = await fetch("/api/stats", {
    method: "GET",
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch stats: ${response.statusText}`);
  }

  return response.json();
}

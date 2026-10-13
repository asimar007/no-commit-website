export async function getLatestVersion(): Promise<string> {
  try {
    const response = await fetch("https://registry.npmjs.org/nocommit/latest", {
      next: { revalidate: 3600 }, // Revalidate every hour
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch version: ${response.statusText}`);
    }

    const data = (await response.json()) as { version: string };
    return data.version;
  } catch (error) {
    console.error("Error fetching latest version:", error);
    return "0.0.5"; // Fallback version
  }
}

export async function getDownloads(): Promise<number | null> {
  const today = new Date().toISOString().split("T")[0];
  try {
    const response = await fetch(
      `https://api.npmjs.org/downloads/point/2024-12-01:${today}/nocommit`,
      { next: { revalidate: 3600 } },
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch downloads: ${response.statusText}`);
    }

    const data = (await response.json()) as { downloads: number };
    return data.downloads;
  } catch (error) {
    console.error("Error fetching npm downloads:", error);
    return null;
  }
}

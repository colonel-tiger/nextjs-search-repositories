import { config } from "dotenv";
import { GitHubClient } from "./client";

// .env.localファイルを読み込む
config({ path: ".env.local" });

async function testSearchRepositories() {
  if (!process.env.NEXT_PUBLIC_GITHUB_ACCESS_TOKEN) {
    console.log(
      "process.env.NEXT_PUBLIC_GITHUB_ACCESS_TOKEN",
      process.env.NEXT_PUBLIC_GITHUB_ACCESS_TOKEN
    );
    throw new Error("NEXT_PUBLIC_GITHUB_ACCESS_TOKEN is not set");
  }

  const client = new GitHubClient(process.env.NEXT_PUBLIC_GITHUB_ACCESS_TOKEN);

  try {
    const result = await client.searchRepositories({
      q: "react",
      sort: "stars",
      order: "desc",
      per_page: 5,
    });

    console.log("Total count:", result.total_count);
    console.log("First 5 repositories:");
    result.items.forEach((repo) => {
      console.log(`- ${repo.full_name} (${repo.stargazers_count} stars)`);
    });
  } catch (error) {
    console.error("Error:", error);
  }
}

// Run the test
testSearchRepositories();

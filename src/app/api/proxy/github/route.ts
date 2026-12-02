import { NextResponse } from "next/server";

interface GitHubUser {
  login: string;
  html_url: string;
  public_repos: number;
  followers: number;
}

interface GitHubRepo {
  stargazers_count: number;
  fork: boolean;
}

export async function GET() {
  const username = process.env.GITHUB_USERNAME?.trim();
  const token = process.env.GITHUB_TOKEN?.trim();

  if (!username) {
    return NextResponse.json({ available: false });
  }

  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "hanifisty-portfolio",
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&type=owner`,
        {
          headers,
          next: { revalidate: 3600 },
        }
      ),
    ]);

    if (!userRes.ok) {
      return NextResponse.json({ available: false });
    }

    const user = (await userRes.json()) as GitHubUser;
    let totalStars = 0;

    if (reposRes.ok) {
      const repos = (await reposRes.json()) as GitHubRepo[];
      totalStars = repos
        .filter((repo) => !repo.fork)
        .reduce((acc, repo) => acc + (repo.stargazers_count || 0), 0);
    }

    return NextResponse.json({
      available: true,
      username: user.login,
      profileUrl: user.html_url,
      publicRepos: user.public_repos,
      followers: user.followers,
      totalStars,
    });
  } catch {
    return NextResponse.json({ available: false });
  }
}

import { config } from "$lib/config";

export type GitHubSearchResponse = {
    items: {
        sha: string;
        html_url: string;
        commit: {
            message: string;
            author: {
                name: string;
                date: string;
            };
        };
        author: {
            login: string;
            avatar_url: string;
            html_url: string;
        } | null;
        repository: {
            full_name: string;
            html_url: string;
        };
    }[];
};

export type Commit = {
    sha: string;
    hash: string;
    url: string;

    message: string;
    description: string;

    date: string;
};

export type Contibution = {
    repo: string;
    repoUrl: string;
    author: string;
    avatar: string | null;
    authorUrl: string | null;

    commits: Commit[]
}

let activity = $state<Contibution[]>([]);
let loaded = false;
let loading: Promise<void> | null = null;

function extractActivity(data: GitHubSearchResponse): Contibution[] {
    const base = data.items.map(item => ({
        sha: item.sha,
        hash: item.sha.slice(0, 10),
        url: item.html_url,

        message: item.commit.message.split("\n")[0],
        description: item.commit.message.split("\n").slice(1).join("\n").trim(),

        date: item.commit.author.date,

        author: item.author?.login ?? item.commit.author.name,
        avatar: item.author?.avatar_url ?? null,
        authorUrl: item.author?.html_url ?? null,

        repo: item.repository.full_name,
        repoUrl: item.repository.html_url,
    })).filter(commit => commit.author == config.githubUsername);

    const out: Contibution[] = [];

    for (const commit of base) {
        if (out.length == 0) {
            out.push({
                repo: commit.repo,
                repoUrl: commit.repoUrl,
                author: commit.author,
                authorUrl: commit.authorUrl,
                avatar: commit.avatar,
                commits: [ commit ]
            });

            continue;
        }

        if (out[out.length - 1].repo == commit.repo) {
            out[out.length - 1].commits.push(commit);
        } else {
            out.push({
                repo: commit.repo,
                repoUrl: commit.repoUrl,
                author: commit.author,
                authorUrl: commit.authorUrl,
                avatar: commit.avatar,
                commits: [ commit ]
            });
        }
    }

    return out;
}

export async function loadActivity() {
    if (loaded) return;
    if (loading) return loading;

    loading = (async () => {
        try {
            const res = await fetch(`https://api.github.com/search/commits?q=author:${config.githubUsername}&sort=committer-date&order=desc`);
            if (!res.ok) throw new Error("GitHub request failed");

            activity = extractActivity(await res.json());
            loaded = true;
        } finally {
            loading = null;
        }
    })();

    return loading;
}

export function getActivity() {
    return activity;
}

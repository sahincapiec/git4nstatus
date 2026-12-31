import IGithubEvent from "src/entities/github-event.interface";
import IGitHub from "./github.interface";

export default class GitHubApi implements IGitHub {
    private baseUrl = "https://api.github.com";
    private headers: Record<string, string>;

    constructor() {
        this.headers = {
            Accept: "application/vnd.github+json",
            "User-Agent": "git4nstatus"
        };
        const token = process.env.GITHUB_TOKEN;
        if (token) {
            this.headers.Authorization = `Bearer ${token}`;
        }
    }

    private get = async (path: string): Promise<IGithubEvent[]> => {
        const response = await fetch(`${this.baseUrl}${path}`, { headers: this.headers });
        if (!response.ok) {
            throw new Error(`GitHub API request failed: ${response.status} ${response.statusText}`);
        }
        return response.json() as Promise<IGithubEvent[]>;
    }

    getEvents = (login: string) => this.get(`/users/${login}/events`);

    getGists = (login: string) => this.get(`/users/${login}/gists`);
}
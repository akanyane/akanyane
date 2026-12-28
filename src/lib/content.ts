export interface Project {
	name: string;
	status: "active" | "archived";
	description: string;
	tags: string[];
	/** Repository creation date, used to pick the latest projects. */
	createdAt: string;
	href: string;
	homepage?: string;
}

export const projects: Project[] = [
	{
		name: "One Piece API",
		status: "active",
		createdAt: "2023-07-06",
		description:
			"A free REST API for the One Piece manga and anime: characters, devil fruits, ships, chapters, episodes, and more. No API key.",
		tags: ["TypeScript", "REST API", "One Piece"],
		href: "https://github.com/akanyane/one-piece-api",
		homepage: "https://onepieceapi.com",
	},
	{
		name: "hanji",
		status: "active",
		createdAt: "2021-02-15",
		description:
			"A free, offline-first platform to learn Korean, from Hangul to TOPIK II. Runs in the browser, no account needed.",
		tags: ["TypeScript", "Korean", "Offline-first"],
		href: "https://github.com/akanyane/hanji",
		homepage: "https://hanji.akanyane.dev",
	},
	{
		name: "sumi",
		status: "active",
		createdAt: "2021-06-02",
		description:
			"A kanji dictionary and study platform with animated stroke order, spaced repetition, and handwriting practice.",
		tags: ["TypeScript", "Japanese"],
		href: "https://github.com/akanyane/sumi",
		homepage: "https://sumi.akanyane.dev",
	},
	{
		name: "terminaut",
		status: "active",
		createdAt: "2026-12-21",
		description:
			"Learn Linux in a real Debian terminal that runs entirely in your browser. No server, no Docker.",
		tags: ["TypeScript", "WebAssembly", "Linux"],
		href: "https://github.com/akanyane/terminaut",
	},
	{
		name: "bifrost",
		status: "active",
		createdAt: "2026-11-12",
		description:
			"A CLI and local MCP server to operate an Ubuntu server over SSH through typed, scoped operations. No raw shell for AI agents.",
		tags: ["TypeScript", "CLI", "MCP"],
		href: "https://github.com/akanyane/bifrost",
	},
	{
		name: "votely",
		status: "active",
		createdAt: "2026-09-25",
		description:
			"An archive of Brazil's 2026 election results, with votes broken down by city and polling section from official TSE data.",
		tags: ["TypeScript", "Open data"],
		href: "https://github.com/akanyane/votely",
		homepage: "https://votely.akanyane.dev",
	},
	{
		name: "darwins-dino",
		status: "active",
		createdAt: "2026-12-26",
		description:
			"Dinosaurs learn to play the dinosaur game through neuroevolution, live in the browser. Neural net and genetic algorithm written from scratch.",
		tags: ["TypeScript", "Neuroevolution", "Game"],
		href: "https://github.com/akanyane/darwins-dino",
		homepage: "https://akanyane.github.io/darwins-dino/",
	},
	{
		name: "dead-pixel",
		status: "active",
		createdAt: "2026-11-07",
		description:
			"A top-down 2D tech-horror mystery shooter for the browser. 5 levels, 5 bosses, and an endless mode.",
		tags: ["TypeScript", "WebGL", "Game"],
		href: "https://github.com/akanyane/dead-pixel",
		homepage: "https://akanyane.github.io/dead-pixel/",
	},
	{
		name: "bit-by-bit",
		status: "active",
		createdAt: "2026-10-31",
		description:
			"An incremental browser game about the history of computing, from a single bit to past the last byte.",
		tags: ["JavaScript", "Game"],
		href: "https://github.com/akanyane/bit-by-bit",
		homepage: "https://akanyane.github.io/bit-by-bit/",
	},
	{
		name: "cambio",
		status: "active",
		createdAt: "2026-11-19",
		description:
			"An editorial-style currency dashboard: the world's currencies, seen from where you stand.",
		tags: ["Astro", "Preact", "TypeScript"],
		href: "https://github.com/akanyane/cambio",
		homepage: "https://cambio.akanyane.dev",
	},
	{
		name: "netmeter",
		status: "active",
		createdAt: "2026-10-16",
		description:
			"A command-line tool that measures latency, download, and upload speed against Cloudflare's test endpoints.",
		tags: ["C", "libcurl", "CLI"],
		href: "https://github.com/akanyane/netmeter",
	},
	{
		name: "rust-store-api",
		status: "active",
		createdAt: "2026-10-09",
		description:
			"A small online-store API with transactional checkout and an embedded SurrealDB, so there's no external database to run.",
		tags: ["Rust", "SurrealDB", "REST API"],
		href: "https://github.com/akanyane/rust-store-api",
	},
	{
		name: "bloodline",
		status: "active",
		createdAt: "2026-12-25",
		description:
			"A live web chat with rooms, friends, and accounts, written in Blood using only the language's own packages.",
		tags: ["Blood", "SQLite"],
		href: "https://github.com/akanyane/bloodline",
	},
	{
		name: "poster-studio",
		status: "active",
		createdAt: "2025-03-19",
		description:
			"A music festival poster generator: pick a template, drag and drop the lineup, export as PNG, JPG, or PDF.",
		tags: ["React", "Vite"],
		href: "https://github.com/akanyane/poster-studio",
		homepage: "https://poster-studio.akanyane.dev",
	},
	{
		name: "akanyane.dev",
		status: "active",
		createdAt: "2024-02-24",
		description:
			"This site: a client-only React app listing everything else I make.",
		tags: ["React", "TanStack Router", "Tailwind"],
		href: "https://github.com/akanyane/akanyane",
		homepage: "https://akanyane.dev",
	},
];

export interface Tool {
	name: string;
	description: string;
	href?: string;
}

export interface ToolGroup {
	label: string;
	tools: Tool[];
}

export const toolGroups: ToolGroup[] = [
	{
		label: "Editors",
		tools: [
			{
				name: "Neovim",
				description: "Modal editor, configured with Lua",
				href: "https://neovim.io",
			},
			{
				name: "Zed",
				description: "Fast, native multiplayer editor built in Rust",
				href: "https://zed.dev",
			},
			{
				name: "VS Code",
				description: "The safe default — an extension for anything",
				href: "https://code.visualstudio.com",
			},
			{
				name: "Cursor",
				description: "VS Code fork built around AI-native editing and chat",
				href: "https://cursor.com",
			},
		],
	},
	{
		label: "Terminal & Shell",
		tools: [
			{
				name: "tmux",
				description: "Terminal multiplexer, sessions that survive reboots",
				href: "https://tmux.github.io",
			},
			{
				name: "Zsh + Starship",
				description: "Shell and a fast, minimal prompt",
				href: "https://starship.rs",
			},
		],
	},
	{
		label: "CLI Utilities",
		tools: [
			{
				name: "ripgrep",
				description: "Fast recursive search, respects .gitignore",
				href: "https://github.com/BurntSushi/ripgrep",
			},
			{
				name: "fzf",
				description: "Fuzzy finder for files, history, everything",
				href: "https://github.com/junegunn/fzf",
			},
			{
				name: "bat",
				description: "cat with syntax highlighting and line numbers",
				href: "https://github.com/sharkdp/bat",
			},
			{
				name: "jq",
				description: "JSON slicing and filtering from the shell",
				href: "https://jqlang.github.io/jq/",
			},
		],
	},
	{
		label: "Backend & Database",
		tools: [
			{
				name: "Supabase",
				description: "Postgres, auth, storage, and realtime behind one API",
				href: "https://supabase.com",
			},
			{
				name: "Convex",
				description:
					"Reactive backend — TypeScript functions and a database that pushes updates",
				href: "https://convex.dev",
			},
			{
				name: "PocketBase",
				description: "SQLite, auth, and a realtime API in a single Go binary",
				href: "https://pocketbase.io",
			},
		],
	},
	{
		label: "Deploy & Infra",
		tools: [
			{
				name: "Fly.io",
				description: "Deploys small apps close to users",
				href: "https://fly.io",
			},
			{
				name: "Caddy",
				description: "Reverse proxy with automatic HTTPS",
				href: "https://caddyserver.com",
			},
			{
				name: "Docker Compose",
				description: "Local multi-container development",
				href: "https://docs.docker.com/compose/",
			},
		],
	},
];

export interface CheatsheetEntry {
	command: string;
	description: string;
}

export const cheatsheetTabs = [
	"git",
	"docker",
	"tmux",
	"regex",
	"linux perms",
] as const;

export type CheatsheetTab = (typeof cheatsheetTabs)[number];

export const cheatsheets: Record<CheatsheetTab, CheatsheetEntry[]> = {
	git: [
		{ command: "git add -p", description: "Stage changes hunk by hunk" },
		{
			command: "git commit --amend --no-edit",
			description: "Add staged changes to the last commit",
		},
		{
			command: "git rebase -i HEAD~3",
			description: "Interactively edit the last 3 commits",
		},
		{
			command: 'git stash push -m "wip"',
			description: "Stash with a message",
		},
		{
			command: "git switch -c branch",
			description: "Create and switch to a new branch",
		},
		{
			command: "git restore --staged file",
			description: "Unstage a file, keep the changes",
		},
		{
			command: "git log --oneline --graph --all",
			description: "Compact branch history as a graph",
		},
		{
			command: "git bisect start",
			description: "Binary search commits for the one that broke things",
		},
	],
	docker: [
		{
			command: "docker ps -a",
			description: "List all containers, including stopped ones",
		},
		{
			command: "docker exec -it <container> sh",
			description: "Open a shell inside a running container",
		},
		{
			command: "docker logs -f <container>",
			description: "Stream logs from a container",
		},
		{
			command: "docker build -t name .",
			description: "Build an image from the Dockerfile in the current dir",
		},
		{
			command: "docker compose up -d",
			description: "Start services in the background",
		},
		{
			command: "docker system prune -a",
			description: "Remove unused containers, networks, and images",
		},
		{
			command: "docker inspect <container>",
			description: "Show low-level container details as JSON",
		},
		{
			command: "docker cp <container>:/path ./local",
			description: "Copy a file out of a container",
		},
	],
	tmux: [
		{ command: "tmux new -s name", description: "Start a new named session" },
		{
			command: "tmux attach -t name",
			description: "Reattach to a running session",
		},
		{ command: "tmux ls", description: "List running sessions" },
		{
			command: "Ctrl-b d",
			description: "Detach from the current session",
		},
		{
			command: 'Ctrl-b % / Ctrl-b "',
			description: "Split the pane vertically / horizontally",
		},
		{
			command: "Ctrl-b <arrow>",
			description: "Move focus between panes",
		},
		{ command: "Ctrl-b c", description: "Create a new window" },
		{
			command: "Ctrl-b [",
			description: "Enter scroll/copy mode",
		},
	],
	regex: [
		{ command: "^abc", description: "Match abc at the start of a line" },
		{ command: "abc$", description: "Match abc at the end of a line" },
		{ command: ".*", description: "Match any characters, greedily" },
		{ command: "\\d+", description: "One or more digits" },
		{ command: "(foo|bar)", description: "Match foo or bar" },
		{
			command: "(?<=foo)bar",
			description: "Match bar only when preceded by foo",
		},
		{
			command: "[^abc]",
			description: "Match any character except a, b, or c",
		},
		{ command: "\\b", description: "Word boundary" },
	],
	"linux perms": [
		{
			command: "chmod 755 file",
			description: "rwxr-xr-x — owner full, group/others read + execute",
		},
		{
			command: "chmod +x script.sh",
			description: "Add execute permission for everyone",
		},
		{
			command: "chmod u+x,g-w file",
			description: "Symbolic form: add exec for owner, remove write for group",
		},
		{
			command: "chown user:group file",
			description: "Change a file's owner and group",
		},
		{
			command: "ls -l",
			description: "Show permissions, owner, and group for files",
		},
		{
			command: "umask 022",
			description: "Set the default permission mask for new files",
		},
		{
			command: "sudo chmod -R 755 dir",
			description: "Recursively set permissions on a directory",
		},
		{ command: "stat file", description: "Show detailed permission metadata" },
	],
};

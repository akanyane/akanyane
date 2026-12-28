import { createFileRoute, Link } from "@tanstack/react-router";

import type { LatestItem } from "@/lib/articles";
import { latestItems, posts } from "@/lib/articles";
import { projects } from "@/lib/content";
import { formatDate } from "@/lib/format-date";
import { usePageTitle } from "@/lib/page-title";

export const Route = createFileRoute("/")({ component: Home });

const dashboardCards = [
	{
		label: "projects",
		title: "Things I've built",
		description: `${projects.length} projects · games, APIs, CLIs`,
		to: "/projects" as const,
	},
	{
		label: "tools",
		title: "The dev toolbox",
		description: "Editors, CLI, backend, deploy",
		to: "/tools" as const,
	},
	{
		label: "cheatsheets",
		title: "Commands I forget",
		description: "git, docker, tmux, regex, linux",
		to: "/cheatsheets" as const,
	},
	{
		label: "guides",
		title: "Longer write-ups",
		description: "Servers, HTTPS, process managers",
		to: "/guides" as const,
	},
	...(posts.length > 0
		? [
				{
					label: "posts",
					title: "The blog",
					description: "Short-form notes & opinions",
					to: "/posts" as const,
				},
			]
		: []),
];

function cardNumber(index: number) {
	return String(index + 1).padStart(2, "0");
}

function Home() {
	usePageTitle();

	return (
		<div>
			<div className="mb-[18px] font-mono text-[13px] tracking-[0.08em] text-brand">
				$ whoami
			</div>
			<h1 className="mb-5 max-w-[680px] text-pretty font-mono text-[32px] font-bold leading-[1.2] tracking-[-0.01em] text-foreground sm:text-[44px]">
				systems, tools & notes from a developer's terminal.
			</h1>
			<p className="mb-10 max-w-[560px] text-base leading-[1.7] text-muted-foreground sm:mb-14">
				A personal hub for the projects I build, the tools I actually use, and
				the commands I always forget.
			</p>

			<div className="mb-12 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:mb-[72px] lg:grid-cols-3">
				{dashboardCards.map((card, i) => (
					<Link
						key={card.to}
						to={card.to}
						className="rounded-[12px] border border-border bg-card p-[26px]"
					>
						<div className="mb-[14px] font-mono text-xs text-brand">
							{cardNumber(i)} · {card.label}
						</div>
						<div className="mb-2 font-mono text-lg font-semibold text-foreground">
							{card.title}
						</div>
						<div className="text-[13px] leading-[1.5] text-muted-foreground">
							{card.description}
						</div>
					</Link>
				))}
				<Link
					to="/about"
					className={`rounded-[12px] border border-primary bg-primary p-[26px] ${dashboardCards.length === 4 ? "sm:col-span-2" : ""}`}
				>
					<div className="mb-[14px] font-mono text-xs text-white/75">
						{cardNumber(dashboardCards.length)} · about
					</div>
					<div className="mb-2 font-mono text-lg font-semibold text-white">
						Who's behind this
					</div>
					<div className="text-[13px] leading-[1.5] text-white/80">
						Bio and contact
					</div>
				</Link>
			</div>

			<div className="mb-5 font-mono text-[13px] tracking-[0.08em] text-brand">
				$ latest
			</div>
			<div className="flex flex-col border-t border-border">
				{latestItems.map((item) => (
					<LatestRow key={item.title} item={item} />
				))}
			</div>
		</div>
	);
}

function LatestRow({ item }: { item: LatestItem }) {
	const className =
		"group flex items-baseline justify-between gap-6 border-b border-border py-[22px]";
	const content = (
		<>
			<div>
				<span className="mr-3 font-mono text-[11px] text-brand">
					{item.type}
				</span>
				<span className="text-[15px] text-foreground transition-colors group-hover:text-brand">
					{item.title}
				</span>
			</div>
			<span className="whitespace-nowrap font-mono text-xs text-muted-foreground">
				{formatDate(item.date)}
			</span>
		</>
	);

	if (item.type === "POST") {
		return (
			<Link
				to="/posts/$slug"
				params={{ slug: item.slug }}
				className={className}
			>
				{content}
			</Link>
		);
	}

	return (
		<a
			href={item.href}
			target="_blank"
			rel="noopener noreferrer"
			className={className}
		>
			{content}
		</a>
	);
}

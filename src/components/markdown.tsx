import { Link } from "@tanstack/react-router";
import type { ComponentProps, ComponentType } from "react";

const components = {
	h2: (props: ComponentProps<"h2">) => (
		<h2
			{...props}
			className="mt-4 font-mono text-lg font-semibold text-foreground"
		/>
	),
	h3: (props: ComponentProps<"h3">) => (
		<h3
			{...props}
			className="mt-2 font-mono text-base font-semibold text-foreground"
		/>
	),
	p: (props: ComponentProps<"p">) => (
		<p
			{...props}
			className="text-sm leading-[1.75] text-muted-foreground in-[blockquote]:text-[13px] in-[blockquote]:leading-[1.6] in-[blockquote]:text-foreground"
		/>
	),
	ul: (props: ComponentProps<"ul">) => (
		<ul
			{...props}
			className="flex list-disc flex-col gap-[6px] pl-5 text-sm leading-[1.7] text-muted-foreground"
		/>
	),
	ol: (props: ComponentProps<"ol">) => (
		<ol
			{...props}
			className="flex list-decimal flex-col gap-[6px] pl-5 text-sm leading-[1.7] text-muted-foreground"
		/>
	),
	blockquote: (props: ComponentProps<"blockquote">) => (
		<blockquote
			{...props}
			className="flex flex-col gap-2 rounded-[10px] border border-primary/30 bg-primary/[0.06] px-4 py-3"
		/>
	),
	code: (props: ComponentProps<"code">) => (
		<code
			{...props}
			className="font-mono text-[13px] text-brand in-[pre]:leading-[1.6]"
		/>
	),
	pre: CodeBlock,
	a: Anchor,
};

function CodeBlock({
	"data-label": label,
	...props
}: ComponentProps<"pre"> & { "data-label"?: string }) {
	return (
		<div className="overflow-hidden rounded-[10px] border border-border bg-card">
			{label ? (
				<div className="border-b border-border px-4 py-2 font-mono text-[11px] text-muted-foreground">
					{label}
				</div>
			) : null}
			<pre {...props} className="overflow-x-auto px-4 py-[14px]" />
		</div>
	);
}

function Anchor({ href = "", children }: ComponentProps<"a">) {
	const className = "text-brand underline-offset-4 hover:underline";

	if (href.startsWith("/")) {
		return (
			<Link to={href} className={className}>
				{children}
			</Link>
		);
	}

	return (
		<a
			href={href}
			target="_blank"
			rel="noopener noreferrer"
			className={className}
		>
			{children}
		</a>
	);
}

export function Markdown({
	content: Content,
}: {
	content: ComponentType<{ components?: object }>;
}) {
	return (
		<div className="flex max-w-[720px] flex-col gap-5">
			<Content components={components} />
		</div>
	);
}

import { useEffect } from "react";

const DEFAULT_TITLE =
	"akanyane.dev — systems, tools & notes from a developer's terminal";

export function usePageTitle(title?: string) {
	useEffect(() => {
		document.title = title ? `${title} — akanyane.dev` : DEFAULT_TITLE;
	}, [title]);
}

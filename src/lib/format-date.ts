export function formatDate(
	isoDate: string,
	options: Intl.DateTimeFormatOptions = {},
) {
	return new Intl.DateTimeFormat("en", {
		month: "short",
		day: "2-digit",
		timeZone: "UTC",
		...options,
	}).format(new Date(isoDate));
}

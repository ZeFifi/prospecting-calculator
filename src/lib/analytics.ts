/**
 * Anonymous usage counting with GoatCounter, without its count.js script:
 * count.js always sends `location.search`, which holds every input of a shared
 * plan. Hits go to the documented `/count` endpoint with only the path,
 * title, referrer without query string, and screen width. No cookie and no
 * storage is used.
 */

export type AnalyticsEvent =
	"calcul-lance" | "lien-copie" | "ics-telecharge" | "cta-clic";

const code = import.meta.env.PUBLIC_GOATCOUNTER_CODE?.trim() ?? "";
const endpoint =
	import.meta.env.PROD && code !== ""
		? `https://${code}.goatcounter.com/count`
		: undefined;

/** Origin and path of a URL, without query string or fragment. */
export function withoutQuery(url: string): string {
	try {
		const { origin, pathname } = new URL(url);
		return `${origin}${pathname}`;
	} catch {
		return "";
	}
}

export function countUrl(
	countEndpoint: string,
	params: Record<string, string>,
): string {
	const query = new URLSearchParams({
		...params,
		// Cache buster, as in count.js.
		rnd: Math.random().toString(36).slice(2, 7),
	});
	return `${countEndpoint}?${query}`;
}

function send(params: Record<string, string>) {
	// Skip local previews of production builds.
	if (
		!endpoint ||
		location.hostname !== new URL(import.meta.env.SITE).hostname
	) {
		return;
	}
	const url = countUrl(endpoint, params);
	if (!navigator.sendBeacon?.(url)) new Image().src = url;
}

export function trackPageView() {
	send({
		p: location.pathname,
		t: document.title,
		r: withoutQuery(document.referrer),
		s: String(screen.width),
	});
}

export function trackEvent(name: AnalyticsEvent) {
	send({ p: name, e: "true" });
}

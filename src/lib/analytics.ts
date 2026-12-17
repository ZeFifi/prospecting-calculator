/**
 * Anonymous usage counting with PostHog (EU cloud), without posthog-js:
 * the SDK would set a cookie or localStorage entry, autocapture clicks and
 * send `location.search`, which holds every input of a shared plan. Events go
 * to the documented `/capture/` endpoint with only the page path, title,
 * referrer without query string, and screen width. No cookie, no storage, no
 * person profile: the distinct id lives in memory for one page load.
 */

export type AnalyticsEvent =
	"calcul-lance" | "lien-copie" | "ics-telecharge" | "cta-clic";

const key = import.meta.env.PUBLIC_POSTHOG_KEY?.trim() ?? "";
const endpoint =
	import.meta.env.PROD && key !== ""
		? "https://eu.i.posthog.com/capture/"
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

export function captureBody(
	apiKey: string,
	event: string,
	distinctId: string,
	properties: Record<string, string>,
): string {
	return JSON.stringify({
		api_key: apiKey,
		event,
		distinct_id: distinctId,
		properties: {
			...properties,
			$process_person_profile: false,
			$geoip_disable: true,
		},
	});
}

// One id per page load, never persisted.
const distinctId = crypto.randomUUID();

function send(event: string, properties: Record<string, string>) {
	// Skip local previews of production builds.
	if (
		!endpoint ||
		location.hostname !== new URL(import.meta.env.SITE).hostname
	) {
		return;
	}
	// A string body is text/plain: a simple request, no CORS preflight.
	const body = captureBody(key, event, distinctId, properties);
	if (!navigator.sendBeacon?.(endpoint, body)) {
		fetch(endpoint, { method: "POST", body, keepalive: true }).catch(() => {
			// Counting is best-effort: a blocked request must not surface to the user.
		});
	}
}

export function trackPageView() {
	send("$pageview", {
		$current_url: withoutQuery(location.href),
		$pathname: location.pathname,
		title: document.title,
		$referrer: withoutQuery(document.referrer),
		$screen_width: String(screen.width),
	});
}

export function trackEvent(name: AnalyticsEvent) {
	send(name, {});
}

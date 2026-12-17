interface ImportMetaEnv {
	/** Paid app URL for the call to action; empty or unset hides it. */
	readonly PUBLIC_CTA_URL?: string;
	/** Link text of the call to action, required when `PUBLIC_CTA_URL` is set. */
	readonly PUBLIC_CTA_LABEL?: string;
	/** PostHog project API key (`phc_…`, EU cloud); empty or unset disables counting. */
	readonly PUBLIC_POSTHOG_KEY?: string;
}

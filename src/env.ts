import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	RESEND_API_KEY: {
		description:
			'Optional Resend API key. When set, contact form submissions are emailed directly instead of opening the visitor’s mail app.',
		schema: (value) => value ?? ''
	},
	CONTACT_TO_EMAIL: {
		description: 'Optional inbox that receives contact form submissions.',
		schema: (value) => value ?? 'nabielmakareem10@gmail.com'
	},
	CONTACT_FROM_EMAIL: {
		description: 'Optional verified sender for Resend emails.',
		schema: (value) => value ?? 'Portfolio <onboarding@resend.dev>'
	}
});

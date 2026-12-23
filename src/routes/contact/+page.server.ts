import { fail } from '@sveltejs/kit';
import { CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL, RESEND_API_KEY } from '$app/env/private';
import { site } from '#lib/data/site';
import type { Actions } from './$types';

const SUBJECTS = ['Project inquiry', 'Freelance work', 'Collaboration', 'Just saying hi'] as const;

export const actions = {
	default: async ({ request }) => {
		const data = await request.formData();

		const name = String(data.get('name') ?? '').trim();
		const email = String(data.get('email') ?? '').trim();
		const subject = String(data.get('subject') ?? '').trim();
		const message = String(data.get('message') ?? '').trim();
		const website = String(data.get('website') ?? '').trim();

		const errors: Record<string, string> = {};

		if (name.length < 2) errors.name = 'Please tell me your name.';
		if (name.length > 100) errors.name = 'That name is a little too long.';
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
			errors.email = 'Please enter a valid email address.';
		}
		if (!SUBJECTS.includes(subject as (typeof SUBJECTS)[number])) {
			errors.subject = 'Please choose a subject.';
		}
		if (message.length < 10) {
			errors.message = 'A little more detail would help (at least 10 characters).';
		}
		if (message.length > 5000) {
			errors.message = 'That message is a bit long — please keep it under 5000 characters.';
		}

		if (Object.keys(errors).length > 0) {
			return fail(400, {
				errors,
				values: { name, email, subject, message }
			});
		}

		// Honeypot triggered: silently accept so bots don't learn anything.
		if (website) {
			return { success: true, delivered: true, name };
		}

		const text = `New message from your portfolio\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`;

		if (RESEND_API_KEY) {
			try {
				const response = await fetch('https://api.resend.com/emails', {
					method: 'POST',
					headers: {
						Authorization: `Bearer ${RESEND_API_KEY}`,
						'Content-Type': 'application/json'
					},
					body: JSON.stringify({
						from: CONTACT_FROM_EMAIL,
						to: [CONTACT_TO_EMAIL],
						reply_to: email,
						subject: `[Portfolio] ${subject} — ${name}`,
						text
					})
				});

				if (response.ok) {
					return { success: true, delivered: true, name };
				}

				console.error('Resend error', response.status, await response.text());
			} catch (error) {
				console.error('Resend request failed', error);
			}

			return fail(502, {
				errors: {
					form: `Something went wrong while sending your message. Please email me directly at ${site.email}.`
				},
				values: { name, email, subject, message }
			});
		}

		// No email service configured: hand the validated message to the visitor's mail app.
		const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
			`[Portfolio] ${subject} — ${name}`
		)}&body=${encodeURIComponent(`${message}\n\n— ${name}\n${email}`)}`;

		return { success: true, delivered: false, name, mailto };
	}
} satisfies Actions;

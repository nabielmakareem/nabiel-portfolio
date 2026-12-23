import type { Attachment } from 'svelte/attachments';

/**
 * Adds the `is-visible` class the first time an element enters the viewport.
 * Elements start hidden only when the `js` class is present on <html>.
 */
function observeReveal(node: Element): void | (() => void) {
	if (typeof IntersectionObserver === 'undefined') {
		node.classList.add('is-visible');
		return;
	}

	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					node.classList.add('is-visible');
					observer.unobserve(node);
				}
			}
		},
		{ threshold: 0.1, rootMargin: '0px 0px -6% 0px' }
	);

	observer.observe(node);

	return () => observer.disconnect();
}

export const reveal: Attachment<Element> = (node) => observeReveal(node);

/** Same as `reveal`, with a stagger delay in milliseconds. */
export function revealDelay(delay: number): Attachment<Element> {
	return (node) => {
		if (node instanceof HTMLElement) {
			node.style.setProperty('--reveal-delay', `${delay}ms`);
		}
		return observeReveal(node);
	};
}

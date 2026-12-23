import { error } from '@sveltejs/kit';
import { getNextProject, getProject, projects } from '#lib/data/projects';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => {
	return projects.map((project) => ({ slug: project.slug }));
};

export const load: PageLoad = ({ params }) => {
	const project = getProject(params.slug);

	if (!project) {
		error(404, 'Project not found');
	}

	return {
		project,
		next: getNextProject(params.slug)
	};
};

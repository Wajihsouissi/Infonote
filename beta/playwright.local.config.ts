import base from './playwright.config';

export default {
    ...base,
    reporter: [['list'], ['json', { outputFile: 'qa/scrum-119/focused-baseline.json' }]],
    projects: base.projects?.map(project => project.name === 'core' || project.name === 'small-screen'
        ? { ...project, use: { ...project.use, channel: 'chrome' } }
        : project.name === 'edge' ? { ...project, retries: 0 } : project),
};

export const mockUser = {
    id: 'usr_1', name: 'Avery Morgan', email: 'avery@example.com', role: 'Product Designer',
    timezone: 'America/New_York', joined: '2025-08-14', streak: 12,
}

export const roadmaps = [
    { id: 'rm1', title: 'Frontend Architect', description: 'Deepen React, TypeScript and scalable UI craft.', status: 'In progress', progress: 68, steps: 8, done: 5, accent: '#ec7c4d' },
    { id: 'rm2', title: 'Data Fluency', description: 'Build confident analytics and visualization skills.', status: 'In progress', progress: 42, steps: 6, done: 3, accent: '#3e7d68' },
    { id: 'rm3', title: 'Technical Leadership', description: 'Grow decision-making and team communication.', status: 'Planning', progress: 18, steps: 5, done: 1, accent: '#d5b55b' },
]

export const skills = [
    { id: 'sk1', name: 'React', category: 'Development', level: 4, target: 5, progress: 80, trend: '+12%' },
    { id: 'sk2', name: 'TypeScript', category: 'Development', level: 3, target: 5, progress: 60, trend: '+8%' },
    { id: 'sk3', name: 'Product Strategy', category: 'Leadership', level: 4, target: 4, progress: 72, trend: '+5%' },
    { id: 'sk4', name: 'Data Visualization', category: 'Analytics', level: 2, target: 4, progress: 45, trend: '+16%' },
]

export const projects = [
    { id: 'pj1', title: 'Trail App Redesign', description: 'Rebuild the primary learning workspace.', status: 'In progress', targetDate: 'Dec 18', progress: 64, tasks: 18, accent: '#ec7c4d' },
    { id: 'pj2', title: 'Design Systems Audit', description: 'Document and consolidate shared UI patterns.', status: 'In review', targetDate: 'Dec 22', progress: 82, tasks: 11, accent: '#3e7d68' },
    { id: 'pj3', title: 'Q1 Learning Brief', description: 'Define capability goals for the next quarter.', status: 'Planning', targetDate: 'Jan 08', progress: 25, tasks: 7, accent: '#d5b55b' },
]

export const tasks = [
    { id: 't1', title: 'Review roadmap milestones', project: 'Trail App Redesign', status: 'Done', priority: 'High', due: 'Today', skill: 'React' },
    { id: 't2', title: 'Prototype analytics filters', project: 'Trail App Redesign', status: 'In progress', priority: 'High', due: 'Today', skill: 'React' },
    { id: 't3', title: 'Update component audit', project: 'Design Systems Audit', status: 'In progress', priority: 'Medium', due: 'Tomorrow', skill: 'Product Strategy' },
    { id: 't4', title: 'Read: effective data stories', project: 'Q1 Learning Brief', status: 'Todo', priority: 'Low', due: 'Dec 6', skill: 'Data Visualization' },
    { id: 't5', title: 'Prepare leadership notes', project: 'Q1 Learning Brief', status: 'Todo', priority: 'Medium', due: 'Dec 8', skill: 'Leadership' },
]

export const notes = [
    { id: 'n1', title: 'React Server Components notes', excerpt: 'A practical distinction between client boundaries and server boundaries…', updated: '2h ago', tags: ['React', 'Learning'] },
    { id: 'n2', title: 'Design critique takeaways', excerpt: 'The strongest handoff used progressive detail instead of a single final spec…', updated: 'Yesterday', tags: ['Leadership', 'Review'] },
    { id: 'n3', title: 'Q1 capability themes', excerpt: 'Technical depth, decision clarity, and cross-functional storytelling…', updated: 'Dec 1', tags: ['Planning'] },
]

export const weeklyActivity = [
    { day: 'Mon', hours: 3.2 }, { day: 'Tue', hours: 4.8 }, { day: 'Wed', hours: 3.5 },
    { day: 'Thu', hours: 5.6 }, { day: 'Fri', hours: 4.1 }, { day: 'Sat', hours: 1.8 }, { day: 'Sun', hours: 2.4 },
]

export const mockApi = {
    auth: {
        async login() { return { user: mockUser, csrfToken: 'mock-csrf-token' } },
        async register() { return { user: mockUser, csrfToken: 'mock-csrf-token' } },
    },
}

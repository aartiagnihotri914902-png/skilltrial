import { useState } from 'react'
import { Link, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import {
    ArrowRight, BarChart3, Bell, BookOpen, Check, ChevronDown, CircleUserRound,
    ClipboardCheck, Clock3, FolderKanban, LayoutDashboard, ListChecks, LockKeyhole,
    Menu, MoreHorizontal, Mountain, NotebookPen, Plus, Search, Settings,
    Sparkles, Target, TrendingUp, UserRound, X,
} from 'lucide-react'
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from 'recharts'
import { ClerkProvider, SignIn, SignUp, SignedIn, SignedOut, RedirectToSignIn } from '@clerk/clerk-react'
import { mockUser, roadmaps, skills, projects, tasks, notes, weeklyActivity } from './mockApi'

const navItems = [
    ['Overview', '/dashboard', LayoutDashboard], ['Roadmaps', '/dashboard/roadmaps', Mountain],
    ['Skills', '/dashboard/skills', Target], ['Projects', '/dashboard/projects', FolderKanban],
    ['Tasks', '/dashboard/tasks', ListChecks], ['Notes', '/dashboard/notes', NotebookPen],
    ['Analytics', '/dashboard/analytics', BarChart3], ['Profile', '/dashboard/profile', CircleUserRound],
]

function Logo({ light = false }) {
    return <Link className={`logo ${light ? 'logoLight' : ''}`} to="/"><span className="logoMark"><Mountain size={19} /></span><span>SkillTrail</span></Link>
}

function PublicNav() {
    const [open, setOpen] = useState(false)
    return <header className="publicNav"><Logo /><button className="mobileMenu" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button><nav className={open ? 'navOpen' : ''}><a href="#features" onClick={() => setOpen(false)}>Features</a><a href="#workflow" onClick={() => setOpen(false)}>How it works</a><a href="#story" onClick={() => setOpen(false)}>For teams</a><Link className="navSignIn" to="/login">Sign in</Link><Link className="navCta" to="/register">Start for free <ArrowRight size={16} /></Link></nav></header>
}

function PublicHome() {
    return <>
        <PublicNav />
        <main>
            <section className="hero">
                <div className="heroCopy"><div className="eyebrow"><Sparkles size={15} /> Your developer growth platform</div><h1>Build skills.<br />Ship projects.<br />Stay focused.</h1><p>Turn learning roadmaps, daily tasks and real projects into visible progress.</p><div className="heroActions"><Link className="primaryButton" to="/register">Start your journey <ArrowRight size={18} /></Link><Link className="textButton" to="/dashboard">Explore the dashboard</Link></div><div className="heroProof"><div className="avatars"><span>A</span><span>M</span><span>K</span></div><div><strong>4.9/5</strong><small> from focused learners</small></div></div></div>
                <div className="heroVisual" aria-label="SkillTrail dashboard preview">
                    <div className="orbit orbitOne" /><div className="orbit orbitTwo" />
                    <div className="previewWindow"><div className="previewTop"><span /><span /><span /><b>My Trail</b></div><div className="previewBody"><aside><span className="miniLogo" /><i /><i /><i /><i /></aside><div className="previewContent"><div className="previewHeading"><div><small>GOOD MORNING, AVERY</small><h3>Keep your momentum.</h3></div><div className="previewAvatar">AM</div></div><div className="previewStats"><div><small>Skills</small><strong>12</strong><em>+3 this month</em></div><div><small>Projects</small><strong>5</strong><em>2 on track</em></div><div><small>Focus</small><strong>84%</strong><em>Great week</em></div></div><div className="previewGrid"><div className="chartCard"><b>Learning rhythm</b><div className="fakeChart"><i /><i /><i /><i /><i /><i /><i /></div></div><div className="trailCard"><b>Active trail</b><div className="trailRing"><span>68%</span></div><small>Frontend Architect</small></div></div></div></div></div>
                </div>
            </section>

            <section className="featureSection" id="features"><div className="sectionHeading"><div><span>Everything in one workspace</span><h2>From learning to<br />measurable growth.</h2></div><p>SkillTrail connects planning, practice and progress in one focused environment.</p></div><div className="featureGrid">
                {[
                    [Mountain, 'Roadmaps', 'Shape a realistic path with milestones, dependencies, and a visible finish line.'],
                    [Target, 'Skills', 'Track your level, set targets, and connect learning to real outcomes.'],
                    [FolderKanban, 'Projects', 'Move from open ideas to organized work with goals and dates.'],
                    [ListChecks, 'Tasks', 'Turn daily effort into focused action with priorities and filters.'],
                    [NotebookPen, 'Notes', 'Capture insight and link it to the work that gave it context.'],
                    [BarChart3, 'Analytics', 'Understand where time becomes progress with useful, honest metrics.'],
                ].map(([Icon, title, copy]) => <article key={title}><div className="featureIcon"><Icon /></div><h3>{title}</h3><p>{copy}</p><Link to="/dashboard">Learn more <ArrowRight size={14} /></Link></article>)}</div>
            </section>

            <section className="workflow" id="workflow"><div className="workflowImage"><div className="workflowPanel"><span className="panelLabel">WEEKLY FOCUS</span><h3>Frontend Architect</h3><div className="stepLine"><div className="step done"><Check />Learn React patterns</div><div className="step done"><Check />Build component library</div><div className="step current"><span>3</span>Ship dashboard experience</div><div className="step"><span>4</span>Document architecture</div></div></div></div><div className="workflowCopy"><span className="sectionKicker">A practical rhythm</span><h2>Plan with purpose.<br />Practice with focus.</h2><ol><li><b>01</b><div><strong>Set your direction</strong><p>Choose a skill path and define the outcomes that matter.</p></div></li><li><b>02</b><div><strong>Work in small steps</strong><p>Turn milestones into tasks you can complete this week.</p></div></li><li><b>03</b><div><strong>Reflect and adjust</strong><p>See what moved forward and decide where to go next.</p></div></li></ol></div></section>

            <section className="story" id="story"><div><span className="sectionKicker">Built for steady growth</span><h2>Ambitious goals feel smaller when every step is visible.</h2></div><blockquote><p>“SkillTrail helped our product team turn scattered learning goals into a shared, measurable practice.”</p><footer><div className="quoteAvatar">JL</div><div><strong>Jordan Lee</strong><small>Director of Product</small></div></footer></blockquote></section>
            <section className="ctaBand"><div><span>START YOUR FIRST TRAIL</span><h2>Make progress you can see.</h2></div><Link className="lightButton" to="/register">Create account <ArrowRight size={18} /></Link></section>
        </main>
        <footer className="publicFooter"><Logo /><p>Plan clearly. Learn consistently. Build what matters.</p><div><a href="#features">Features</a><a href="#workflow">Product</a><Link to="/login">Sign in</Link></div><small>© 2026 SkillTrail</small></footer>
    </>
}

function AuthPage({ mode }) {
    return <div className="authPage">
        <Link className="authBack" to="/"><ArrowRight size={16} /> Back to SkillTrail</Link>
        <div className="authBrand"><Logo /></div>
        <div className="authCard clerkCard">
            {mode === 'register'
                ? <SignUp routing="path" path="/register" signInUrl="/login" forceRedirectUrl="/dashboard" />
                : <SignIn routing="path" path="/login" signUpUrl="/register" forceRedirectUrl="/dashboard" />}
        </div>
    </div>
}

function ClerkSetupRequired() {
    return <main className="authPage">
        <div className="authCard clerkSetup">
            <span>AUTHENTICATION SETUP</span>
            <h1>Connect Clerk to continue.</h1>
            <p>Add VITE_CLERK_PUBLISHABLE_KEY and CLERK_SECRET_KEY in the local environment files.</p>
        </div>
    </main>
}

function ProtectedDashboard() {
    return <>
        <SignedIn><DashboardLayout /></SignedIn>
        <SignedOut><RedirectToSignIn /></SignedOut>
    </>
}

function DashboardLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(false)
    const location = useLocation()
    const navigate = useNavigate()
    return <div className="dashboardShell"><aside className={sidebarOpen ? 'sidebar sidebarOpen' : 'sidebar'}><div className="sidebarTop"><Logo /><button className="sidebarClose" onClick={() => setSidebarOpen(false)}><X /></button></div><nav>{navItems.map(([label, path, Icon]) => { const active = location.pathname === path || (path === '/dashboard' && location.pathname === '/dashboard/overview'); return <Link key={path} className={active ? 'sideLink active' : 'sideLink'} to={path} onClick={() => setSidebarOpen(false)}><Icon size={18} /><span>{label}</span></Link> })}</nav><div className="sidebarBottom"><button><Settings size={18} /> Settings</button><div className="userBlock"><div className="userAvatar">AM</div><div><strong>Avery Morgan</strong><small>Personal workspace</small></div><ChevronDown size={16} /></div></div></aside>{sidebarOpen && <button className="sidebarScrim" aria-label="Close menu" onClick={() => setSidebarOpen(false)} />}<section className="dashboardMain"><header className="dashboardHeader"><button className="mobileMenu dashboardMenu" onClick={() => setSidebarOpen(true)}><Menu /></button><div className="headerSearch"><Search size={17} /><input placeholder="Search anything" /></div><div className="headerActions"><button className="iconButton" aria-label="Notifications"><Bell size={19} /><span /></button><button className="createButton" onClick={() => navigate('/dashboard/tasks')}><Plus size={17} /> New task</button></div></header><div className="dashboardContent"><Routes><Route index element={<Overview />} /><Route path="overview" element={<Overview />} /><Route path="roadmaps" element={<Roadmaps />} /><Route path="skills" element={<Skills />} /><Route path="projects" element={<Projects />} /><Route path="tasks" element={<Tasks />} /><Route path="notes" element={<Notes />} /><Route path="analytics" element={<Analytics />} /><Route path="profile" element={<Profile />} /><Route path="*" element={<Navigate to="/dashboard" replace />} /></Routes></div></section></div>
}

function PageHeading({ eyebrow, title, action, onAction }) { return <div className="pageHeading"><div><span>{eyebrow}</span><h1>{title}</h1></div>{action && <button className="createButton" onClick={onAction}><Plus size={17} /> {action}</button>}</div> }

function Overview() {
    return <><PageHeading eyebrow="THURSDAY, DECEMBER 3" title="Good morning, Avery" /><section className="metricGrid"><Metric label="Active roadmaps" value="3" detail="1 needs attention" icon={Mountain} /><Metric label="Skills in progress" value="12" detail="3 improved this month" icon={Target} /><Metric label="Open tasks" value="8" detail="3 due this week" icon={ClipboardCheck} /><Metric label="Focus time" value="18h" detail="+2h from last week" icon={Clock3} /></section><section className="overviewGrid"><div className="panel activityPanel"><div className="panelHeader"><div><span>LEARNING RHYTHM</span><h2>Weekly activity</h2></div><button>View analytics</button></div><div className="chartLegend"><strong>18.4h</strong><span><TrendingUp size={14} /> 12% this week</span></div><div className="activityChart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={weeklyActivity}><defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#3e7d68" stopOpacity={0.28} /><stop offset="95%" stopColor="#3e7d68" stopOpacity={0} /></linearGradient></defs><XAxis dataKey="day" axisLine={false} tickLine={false} /><Tooltip /><Area type="monotone" dataKey="hours" stroke="#3e7d68" strokeWidth={3} fill="url(#area)" /></AreaChart></ResponsiveContainer></div></div><div className="panel tasksPanel"><div className="panelHeader"><div><span>UP NEXT</span><h2>Recent tasks</h2></div><Link to="/dashboard/tasks">View all</Link></div><TaskRows compact /></div></section><section className="overviewBottom"><div className="panel"><div className="panelHeader"><div><span>YOUR PATH</span><h2>Active roadmaps</h2></div><Link to="/dashboard/roadmaps">View all</Link></div><div className="roadmapCompact">{roadmaps.slice(0, 2).map(r => <div key={r.id}><div className="roadmapIcon" style={{ background: r.accent }}><Mountain /></div><div><strong>{r.title}</strong><small>{r.done} of {r.steps} milestones</small><div className="progressTrack"><i style={{ width: `${r.progress}%`, background: r.accent }} /></div></div><b>{r.progress}%</b></div>)}</div></div><div className="panel streakPanel"><span>CONSISTENCY</span><h2>12 day streak</h2><div className="streakDays">{['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <div key={i} className={i < 5 ? 'on' : ''}>{i < 5 ? <Check /> : <span />}<small>{d}</small></div>)}</div></div></section></>
}

function Metric({ label, value, detail, icon: Icon }) { return <div className="metric"><div className="metricIcon"><Icon /></div><div><span>{label}</span><strong>{value}</strong><small>{detail}</small></div></div> }

function TaskRows({ compact = false }) { return <div className="taskRows">{tasks.slice(0, compact ? 4 : tasks.length).map(task => <div className="taskRow" key={task.id}><button className={task.status === 'Done' ? 'taskCheck checked' : 'taskCheck'}>{task.status === 'Done' && <Check size={13} />}</button><div><strong className={task.status === 'Done' ? 'doneText' : ''}>{task.title}</strong><small>{task.project} · {task.due}</small></div>{!compact && <span className={`priority ${task.priority.toLowerCase()}`}>{task.priority}</span>}<button className="rowMenu"><MoreHorizontal /></button></div>)}</div> }

function Roadmaps() { const [selected, setSelected] = useState(roadmaps[0]); return <><PageHeading eyebrow="LEARNING PATHS" title="Roadmaps" action="New roadmap" /><section className="roadmapLayout"><div className="roadmapList">{roadmaps.map(r => <button key={r.id} className={selected.id === r.id ? 'roadmapCard selected' : 'roadmapCard'} onClick={() => setSelected(r)}><div className="cardTop"><div className="roadmapIcon" style={{ background: r.accent }}><Mountain /></div><MoreHorizontal /></div><h3>{r.title}</h3><p>{r.description}</p><div className="cardProgress"><span>{r.done}/{r.steps} milestones</span><strong>{r.progress}%</strong></div><div className="progressTrack"><i style={{ width: `${r.progress}%`, background: r.accent }} /></div></button>)}</div><div className="panel roadmapDetail"><div className="detailTop"><div><span>{selected.status}</span><h2>{selected.title}</h2><p>{selected.description}</p></div><button className="outlineButton">Edit</button></div><div className="milestones">{['Foundation and patterns', 'Component architecture', 'State strategy', 'Accessibility pass', 'Performance audit', 'Capstone project', 'Team walkthrough', 'Published case study'].map((step, i) => <div className={i < selected.done ? 'milestone complete' : i === selected.done ? 'milestone current' : 'milestone'} key={step}><div>{i < selected.done ? <Check /> : i + 1}</div><strong>{step}</strong><small>{i < selected.done ? 'Completed' : i === selected.done ? 'Current milestone' : 'Upcoming'}</small></div>)}</div></div></section></> }

function Skills() { const [filter, setFilter] = useState('All'); return <><PageHeading eyebrow="CAPABILITY TRACKER" title="Skills" action="Add skill" /><div className="filterBar"><div>{['All', 'Development', 'Leadership', 'Analytics'].map(x => <button key={x} className={filter === x ? 'active' : ''} onClick={() => setFilter(x)}>{x}</button>)}</div><button className="outlineButton"><BarChart3 size={16} /> Matrix view</button></div><div className="skillGrid">{skills.filter(s => filter === 'All' || s.category === filter).map(s => <article className="skillCard" key={s.id}><div className="skillTop"><div className="skillIcon">{s.name.slice(0, 1)}</div><MoreHorizontal /></div><span>{s.category}</span><h3>{s.name}</h3><div className="levelRow">{[1, 2, 3, 4, 5].map(n => <i key={n} className={n <= s.level ? 'filled' : ''} />)}</div><div className="skillMeta"><span>Level {s.level} of 5</span><strong>{s.trend}</strong></div><div className="progressTrack"><i style={{ width: `${s.progress}%` }} /></div></article>)}</div></> }

function Projects() { const [status, setStatus] = useState('All'); return <><PageHeading eyebrow="WORK IN MOTION" title="Projects" action="New project" /><div className="filterBar"><div>{['All', 'In progress', 'In review', 'Planning'].map(x => <button key={x} className={status === x ? 'active' : ''} onClick={() => setStatus(x)}>{x}</button>)}</div></div><div className="projectGrid">{projects.filter(p => status === 'All' || p.status === status).map(p => <article className="projectCard" key={p.id}><div className="projectTop" style={{ '--project': p.accent }}><FolderKanban /><MoreHorizontal /></div><span className={`statusBadge ${p.status.toLower == 'in progress' ? 'blue' : p.status.toLower == 'in review' ? 'green' : 'yellow'}`}>{p.status}</span><h3>{p.title}</h3><p>{p.description}</p><div className="projectMeta"><span><ListChecks size={15} />{p.tasks} tasks</span><span><Clock3 size={15} /> {p.targetDate}</span></div><div className="cardProgress"><span>Progress</span><strong>{p.progress}%</strong></div><div className="progressTrack"><i style={{ width: `${p.progress}%`, background: p.accent }} /></div></article>)}</div></> }

function Tasks() { const [filter, setFilter] = useState('All'); const [done, setDone] = useState(tasks.map(t => t.status === 'Done' ? t.id : null).filter(Boolean)); function toggle(id) { setDone(v => v.includes(id) ? v.filter(x => x !== id) : [...v, id]) } return <><PageHeading eyebrow="DAILY EXECUTION" title="Tasks" action="Add task" /><div className="taskToolbar"><div className="filterBar inline"><div>{['All', 'Today', 'In progress', 'Todo'].map(x => <button key={x} className={filter === x ? 'active' : ''} onClick={() => setFilter(x)}>{x}</button>)}</div></div><button className="outlineButton"><Check size={16} /> Clear completed</button></div><div className="panel fullTaskList">{tasks.filter(t => filter === 'All' || (filter === 'Today' && t.due === 'Today') || (filter === 'In progress' && t.status === 'In progress') || (filter === 'Todo' && t.status === 'Todo')).map(t => <div className="taskRow" key={t.id}><button className={done.includes(t.id) ? 'taskCheck checked' : 'taskCheck'} onClick={() => toggle(t.id)}>{done.includes(t.id) && <Check size={13} />}</button><div><strong className={done.includes(t.id) ? 'doneText' : ''}>{t.title}</strong><small>{t.project}</small></div><span className="taskSkill">{t.skill}</span><span className={`priority ${t.priority.toLowerCase()}`}>{t.priority}</span><span className="taskDue">{t.due}</span><button className="rowMenu"><MoreHorizontal /></button></div>)}</div></> }

function Notes() { const [selected, setSelected] = useState(notes[0]); return <><PageHeading eyebrow="IDEAS AND INSIGHT" title="Notes" action="New note" /><section className="notesLayout"><div className="notesList"><div className="notesSearch"><Search /><input placeholder="Search notes" /></div>{notes.map(n => <button key={n.id} className={selected.id === n.id ? 'noteCard active' : 'noteCard'} onClick={() => setSelected(n)}><h3>{n.title}</h3><p>{n.excerpt}</p><div><small>{n.updated}</small><div>{n.tags.map(t => <span key={t}>{t}</span>)}</div></div></button>)}</div><article className="panel noteDetail"><div className="noteToolbar"><div><span>{selected.updated}</span><h1>{selected.title}</h1></div><button className="outlineButton">Edit note</button></div><div className="noteBody"><p>Good ideas become useful when they stay connected to the work that produced them.</p><h2>Key takeaway</h2><p>{selected.excerpt}</p><blockquote>“Make the next step clear enough to begin, but flexible enough to learn.”</blockquote><h2>Next action</h2><p>Turn this note into a small task and schedule it beside the closest related milestone.</p></div></article></section></> }

function Analytics() { return <><PageHeading eyebrow="YOUR TRAJECTORY" title="Analytics" /><section className="analyticsGrid"><div className="panel analyticsChart"><div className="panelHeader"><div><span>LEARNING HOURS</span><h2>Growth over time</h2></div><button>Last 7 days <ChevronDown /></button></div><div className="largeChart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={weeklyActivity}><defs><linearGradient id="analyticsArea" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#ec7c4d" stopOpacity={0.25} /><stop offset="95%" stopColor="#ec7c4d" stopOpacity={0} /></linearGradient></defs><XAxis dataKey="day" axisLine={false} tickLine={false} /><Tooltip /><Area type="monotone" dataKey="hours" stroke="#ec7c4d" strokeWidth={3} fill="url(#analyticsArea)" /></AreaChart></ResponsiveContainer></div></div><div className="panel distribution"><span>PROJECT STATUS</span><h2>Work distribution</h2>{[['On track', 64, '#3e7d68'], ['At risk', 21, '#ec7c4d'], ['Planning', 15, '#d5b55b']].map(([x, v, c]) => <div className="distributionRow" key={x}><div><span>{x}</span><strong>{v}%</strong></div><div className="progressTrack"><i style={{ width: `${v}%`, background: c }} /></div></div>)}</div></section><section className="analyticsMetrics"><Metric label="Tasks completed" value="42" detail="+8 this month" icon={ClipboardCheck} /><Metric label="Learning streak" value="12d" detail="Personal best: 16d" icon={Sparkles} /><Metric label="Skills advanced" value="7" detail="Across 4 categories" icon={TrendingUp} /></section></> }

function Profile() { const [saved, setSaved] = useState(false); return <><PageHeading eyebrow="ACCOUNT" title="Profile & settings" /><section className="profileLayout"><aside className="panel profileCard"><div className="profileAvatar">AM</div><h2>Avery Morgan</h2><p>Product Designer</p><div className="profileStat"><span><strong>12</strong> day streak</span><span><strong>4</strong> active paths</span></div></aside><form className="panel profileForm" onSubmit={(e) => { e.preventDefault(); setSaved(true); setTimeout(() => setSaved(false), 1800) }}><div className="formHeader"><div><span>PERSONAL DETAILS</span><h2>Profile information</h2></div>{saved && <div className="savedMessage"><Check /> Saved</div>}</div><div className="formGrid"><label>Full name<input defaultValue={mockUser.name} /></label><label>Email<input type="email" defaultValue={mockUser.email} /></label><label>Role<input defaultValue={mockUser.role} /></label><label>Time zone<select defaultValue="Eastern"><option>Eastern</option><option>Central</option><option>Pacific</option></select></label></div><h3>Security</h3><div className="securityRows"><div><LockKeyhole /><span><strong>Password</strong><small>Last changed 42 days ago</small></span><button type="button" className="outlineButton">Change</button></div><div><UserRound /><span><strong>Active sessions</strong><small>MacBook Pro · New York</small></span><button type="button" className="outlineButton">Manage</button></div></div><button className="createButton" type="submit">Save changes</button></form></section></> }

export default function App() {
    const clerkPublishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

    if (!clerkPublishableKey) return <ClerkSetupRequired />

    return <ClerkProvider publishableKey={clerkPublishableKey}>
        <Routes>
            <Route path="/" element={<PublicHome />} />
            <Route path="/login" element={<AuthPage mode="login" />} />
            <Route path="/register" element={<AuthPage mode="register" />} />
            <Route path="/dashboard/*" element={<ProtectedDashboard />} />
        </Routes>
    </ClerkProvider>
}

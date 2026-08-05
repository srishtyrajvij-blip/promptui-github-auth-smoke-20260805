import { cookies } from "next/headers";
import Link from "next/link";
import { BellRing as _lr_BellRing, CalendarDays as _lr_CalendarDays, Database as _lr_Database, ExternalLink as _lr_ExternalLink, Image as _lr_ImageIcon, LayoutDashboard as _lr_LayoutDashboard, LockKeyhole as _lr_LockKeyhole, LogOut as _lr_LogOut, Megaphone as _lr_Megaphone, ShieldCheck as _lr_ShieldCheck, Sparkles as _lr_Sparkles, UsersRound as _lr_UsersRound } from 'lucide-react';
import { expectedAdminSession } from "../../lib/admin-auth";
import { fixtures, playCricketUrl, sponsors, teams } from "../../lib/tournament";
const BellRing = _lr_BellRing || (() => null);
const CalendarDays = _lr_CalendarDays || (() => null);
const Database = _lr_Database || (() => null);
const ExternalLink = _lr_ExternalLink || (() => null);
const ImageIcon = _lr_ImageIcon || (() => null);
const LayoutDashboard = _lr_LayoutDashboard || (() => null);
const LockKeyhole = _lr_LockKeyhole || (() => null);
const LogOut = _lr_LogOut || (() => null);
const Megaphone = _lr_Megaphone || (() => null);
const ShieldCheck = _lr_ShieldCheck || (() => null);
const Sparkles = _lr_Sparkles || (() => null);
const UsersRound = _lr_UsersRound || (() => null);
export const metadata = { title: "Management" };
export const dynamic = "force-dynamic";
async function isAuthenticated() {
    const store = await cookies();
    const provided = store.get("mkair_admin_session")?.value;
    const expected = await expectedAdminSession();
    return Boolean(provided && expected && provided === expected);
}
export default async function AdminPage({ searchParams }: {
    searchParams: Promise<{
        error?: string;
    }>;
}) {
    const authenticated = await isAuthenticated();
    const params = await searchParams;
    const configured = Boolean(process.env.ADMIN_ACCESS_CODE && process.env.ADMIN_SESSION_SECRET);
    if (!authenticated) {
        return (<main data-promptui-id="promptui-app-admin-page-main-1" className="admin-login max-w-7xl mx-auto px-4">
        <div data-promptui-id="promptui-app-admin-page-div-2" className="admin-login-art max-w-7xl mx-auto px-4">
          <div data-promptui-id="promptui-app-admin-page-div-3" className="brand admin-brand max-w-7xl mx-auto px-4">
            <span data-promptui-id="promptui-app-admin-page-span-4" className="brand-mark">ID</span>
            <span><b>MK AIR</b><small>MANAGEMENT STUDIO</small></span>
          </div>
          <div data-promptui-id="promptui-app-admin-page-div-8" className="max-w-7xl mx-auto px-4">
            <p data-promptui-id="promptui-app-admin-page-p-9" className="eyebrow">Website handover built in</p>
            <h1 data-promptui-id="promptui-app-admin-page-h1-10" className="font-semibold tracking-tight">Your tournament.<br /><em>Your control.</em></h1>
            <p>Manage website announcements, sponsors, venue notes, gallery highlights and links without touching match scoring.</p>
          </div>
          <div data-promptui-id="promptui-app-admin-page-div-14" className="admin-feature-row max-w-7xl mx-auto px-4">
            <span><ShieldCheck /> Protected access</span>
            <span><Database /> Cloud-ready content</span>
          </div>
        </div>
        <div data-promptui-id="promptui-app-admin-page-div-19" className="admin-login-panel max-w-7xl mx-auto px-4">
          <Link data-promptui-id="promptui-app-admin-page-Link-20" href="/" className="back-link transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95">← Return to tournament</Link>
          <div data-promptui-id="promptui-app-admin-page-div-21" className="admin-login-box max-w-7xl mx-auto px-4">
            <LockKeyhole />
            <p data-promptui-id="promptui-app-admin-page-p-23" className="eyebrow">Management access</p>
            <h2 data-promptui-id="promptui-app-admin-page-h2-24" className="font-semibold tracking-tight">Welcome back.</h2>
            <p>Enter the private access code supplied to MK AIR management.</p>
            {!configured ? (<div data-promptui-id="promptui-app-admin-page-div-26" className="config-message max-w-7xl mx-auto px-4">
                <Database />
                <div data-promptui-id="promptui-app-admin-page-div-28" className="max-w-7xl mx-auto px-4">
                  <b>Admin activation is optional for launch</b>
                  <span>The public site needs no database. Add the two admin environment values when MK AIR is ready to enable protected management access.</span>
                </div>
              </div>) : (<form data-promptui-id="promptui-app-admin-page-form-31" action="/api/admin/login" method="post" className="transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95">
                <label htmlFor="code">Access code</label>
                <input data-promptui-id="promptui-app-admin-page-input-33" id="code" name="code" type="password" autoComplete="current-password" required className="transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95"/>
                {params.error && <p data-promptui-id="promptui-app-admin-page-p-34" className="form-error">That access code was not recognised.</p>}
                <button data-promptui-id="promptui-app-admin-page-button-35" className="button button-primary transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95" type="submit">Open management studio</button>
              </form>)}
          </div>
        </div>
      </main>);
    }
    const modules = [
        { icon: Megaphone, title: "Announcements", copy: "Publish match-day, weather and venue notices.", count: "0 drafts" },
        { icon: CalendarDays, title: "Fixture highlights", copy: "Feature the next match and link official results.", count: `${fixtures.length} seeded` },
        { icon: UsersRound, title: "Teams", copy: "Manage team names, logos and public profile copy.", count: `${teams.length} teams` },
        { icon: Sparkles, title: "Sponsors", copy: "Update partner tiers, logos and destination links.", count: `${sponsors.length} active` },
        { icon: ImageIcon, title: "Gallery", copy: "Curate approved tournament photos and videos.", count: "Ready to connect" },
        { icon: BellRing, title: "Social links", copy: "Maintain Instagram, Facebook and contact links.", count: "2 connected" },
    ];
    return (<main data-promptui-id="promptui-app-admin-page-main-36" className="admin-shell max-w-7xl mx-auto px-4">
      <aside data-promptui-id="promptui-app-admin-page-aside-37" className="admin-sidebar max-w-7xl mx-auto px-4">
        <Link data-promptui-id="promptui-app-admin-page-Link-38" href="/" className="brand admin-brand transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95">
          <span data-promptui-id="promptui-app-admin-page-span-39" className="brand-mark">ID</span>
          <span><b>MK AIR</b><small>MANAGEMENT</small></span>
        </Link>
        <nav data-promptui-id="promptui-app-admin-page-nav-43" className="max-w-7xl mx-auto px-4">
          <a data-promptui-id="promptui-app-admin-page-a-44" className="active transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95" href="#overview"><LayoutDashboard /> Overview</a>
          <a data-promptui-id="promptui-app-admin-page-a-46" href="#content" className="transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95"><Megaphone /> Website content</a>
          <a data-promptui-id="promptui-app-admin-page-a-48" href="#integration" className="transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95"><Database /> Integrations</a>
        </nav>
        <form data-promptui-id="promptui-app-admin-page-form-50" action="/api/admin/logout" method="post" className="transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95">
          <button data-promptui-id="promptui-app-admin-page-button-51" type="submit" className="transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95"><LogOut /> Sign out</button>
        </form>
      </aside>
      <section data-promptui-id="promptui-app-admin-page-section-53" className="admin-content max-w-7xl mx-auto px-4">
        <header data-promptui-id="promptui-app-admin-page-header-54" className="max-w-7xl mx-auto px-4">
          <div data-promptui-id="promptui-app-admin-page-div-55" className="max-w-7xl mx-auto px-4"><p data-promptui-id="promptui-app-admin-page-p-56" className="eyebrow">MK AIR ID Cup 2026</p><h1 data-promptui-id="promptui-app-admin-page-h1-57" className="font-semibold tracking-tight">Content control room</h1></div>
          <Link data-promptui-id="promptui-app-admin-page-Link-58" href="/" className="button button-outline transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95">View website <ExternalLink size={16}/></Link>
        </header>
        <div data-promptui-id="promptui-app-admin-page-div-60" className="admin-status max-w-7xl mx-auto px-4">
          <span data-promptui-id="promptui-app-admin-page-span-61" className="pulse-dot"/>
          <div data-promptui-id="promptui-app-admin-page-div-62" className="max-w-7xl mx-auto px-4"><b>Public experience ready</b><p>Fixtures use seeded fallback data and can sync from Play-Cricket. Only admin-published website copy needs lightweight storage.</p></div>
          <span>LAUNCH READY</span>
        </div>
        <div data-promptui-id="promptui-app-admin-page-div-66" id="overview" className="admin-metrics max-w-7xl mx-auto px-4">
          <article data-promptui-id="promptui-app-admin-page-article-67" className="max-w-7xl mx-auto px-4"><span>Website modules</span><strong>06</strong><small>handover-ready</small></article>
          <article data-promptui-id="promptui-app-admin-page-article-71" className="max-w-7xl mx-auto px-4"><span>Official fixtures</span><strong>18</strong><small>linked to Play-Cricket</small></article>
          <article data-promptui-id="promptui-app-admin-page-article-75" className="max-w-7xl mx-auto px-4"><span>Partners</span><strong>04</strong><small>publicly visible</small></article>
          <article data-promptui-id="promptui-app-admin-page-article-79" className="max-w-7xl mx-auto px-4"><span>Venues</span><strong>03</strong><small>directions configured</small></article>
        </div>
        <div data-promptui-id="promptui-app-admin-page-div-83" id="content" className="admin-section-head max-w-7xl mx-auto px-4">
          <div data-promptui-id="promptui-app-admin-page-div-84" className="max-w-7xl mx-auto px-4"><p data-promptui-id="promptui-app-admin-page-p-85" className="eyebrow">Website content</p><h2 data-promptui-id="promptui-app-admin-page-h2-86" className="font-semibold tracking-tight">What management can control</h2></div>
          <span>Scoring remains on Play-Cricket</span>
        </div>
        <div data-promptui-id="promptui-app-admin-page-div-88" className="admin-module-grid max-w-7xl mx-auto px-4">
          {modules.map((module) => (<article data-promptui-id="promptui-app-admin-page-article-89" key={module.title} className="max-w-7xl mx-auto px-4">
              <module.icon />
              <div data-promptui-id="promptui-app-admin-page-div-91" className="max-w-7xl mx-auto px-4"><h3 data-promptui-id="promptui-app-admin-page-h3-92" className="font-semibold tracking-tight">{module.title}</h3><p>{module.copy}</p></div>
              <span>{module.count}</span>
            </article>))}
        </div>
        <div data-promptui-id="promptui-app-admin-page-div-95" id="integration" className="integration-card max-w-7xl mx-auto px-4">
          <div data-promptui-id="promptui-app-admin-page-div-96" className="max-w-7xl mx-auto px-4">
            <p data-promptui-id="promptui-app-admin-page-p-97" className="eyebrow">Official data connection</p>
            <h2 data-promptui-id="promptui-app-admin-page-h2-98" className="font-semibold tracking-tight">Play-Cricket display adapter</h2>
            <p>Once the API credentials are available, PromptUI can connect verified fixtures and results without changing the public design.</p>
          </div>
          <a data-promptui-id="promptui-app-admin-page-a-100" href={playCricketUrl} target="_blank" rel="noreferrer" className="button button-light transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95">Open Play-Cricket <ExternalLink size={16}/></a>
        </div>
      </section>
    </main>);
}

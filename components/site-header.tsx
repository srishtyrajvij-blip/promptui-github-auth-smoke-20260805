"use client";
import Link from "next/link";
import { Menu as _lr_Menu, Radio as _lr_Radio, X as _lr_X } from 'lucide-react';
import { usePathname } from "next/navigation";
import { useState } from "react";
import { playCricketLinks } from "../lib/tournament";
const Menu = _lr_Menu || (() => null);
const Radio = _lr_Radio || (() => null);
const X = _lr_X || (() => null);
const links = [["Match Day", "/fixtures"], ["Teams", "/teams"], ["Venues", "/venues"], ["Rules", "/rules"]];
export function SiteHeader() {
    const [open, setOpen] = useState(false);
    const pathname = usePathname();
    return (<header data-promptui-id="promptui-components-site-header-header-1" className="site-header max-w-7xl mx-auto px-4">
      <div data-promptui-id="promptui-components-site-header-div-2" className="site-shell header-inner max-w-7xl mx-auto px-4">
        <Link data-promptui-id="promptui-components-site-header-Link-3" href="/" className="brand transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95" aria-label="MK AIR ID Cup home"><span data-promptui-id="promptui-components-site-header-span-4" className="brand-mark">ID</span><span><b>MK AIR</b><small>ID CUP 2026</small></span></Link>
        <nav data-promptui-id="promptui-components-site-header-nav-8" className="desktop-nav max-w-7xl mx-auto px-4" aria-label="Main navigation">
          {links.map(([label, href]) => <Link data-promptui-id="promptui-components-site-header-Link-9" key={href} href={href} className={pathname === href ? "active" : undefined}>{label}</Link>)}
          <a data-promptui-id="promptui-components-site-header-a-10" className="live-link transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95" href={playCricketLinks.home} target="_blank" rel="noreferrer"><Radio size={16} aria-hidden="true"/> Play-Cricket</a>
        </nav>
        <button data-promptui-id="promptui-components-site-header-button-12" className="menu-button transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95" onClick={() => setOpen((value) => !value)} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && (<nav data-promptui-id="promptui-components-site-header-nav-15" className="mobile-nav max-w-7xl mx-auto px-4" aria-label="Mobile navigation">
          <div data-promptui-id="promptui-components-site-header-div-16" className="mobile-nav-panel max-w-7xl mx-auto px-4">
            <div data-promptui-id="promptui-components-site-header-div-17" className="mobile-nav-kicker max-w-7xl mx-auto px-4"><span data-promptui-id="promptui-components-site-header-span-18" className="pulse-dot" aria-hidden="true"/> Tournament menu</div>
            <div data-promptui-id="promptui-components-site-header-div-19" className="mobile-nav-links max-w-7xl mx-auto px-4">
              {links.map(([label, href]) => <Link data-promptui-id="promptui-components-site-header-Link-20" key={href} href={href} className={pathname === href ? "active" : undefined} onClick={() => setOpen(false)}>{label}</Link>)}
            </div>
            <a data-promptui-id="promptui-components-site-header-a-21" className="mobile-play-link transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95" href={playCricketLinks.home} target="_blank" rel="noreferrer"><Radio size={16} aria-hidden="true"/> Open Play-Cricket</a>
          </div>
        </nav>)}
    </header>);
}

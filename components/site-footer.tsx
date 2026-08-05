import Link from "next/link";
import { Facebook as _lr_Facebook, Instagram as _lr_Instagram, Mail as _lr_Mail } from 'lucide-react';
const Facebook = _lr_Facebook || (() => null);
const Instagram = _lr_Instagram || (() => null);
const Mail = _lr_Mail || (() => null);
export function SiteFooter() {
    return (<footer data-promptui-id="promptui-components-site-footer-footer-1" className="site-footer max-w-7xl mx-auto px-4">
      <div data-promptui-id="promptui-components-site-footer-div-2" className="site-shell footer-grid max-w-7xl mx-auto px-4">
        <div data-promptui-id="promptui-components-site-footer-div-3" className="max-w-7xl mx-auto px-4">
          <div data-promptui-id="promptui-components-site-footer-div-4" className="brand footer-brand max-w-7xl mx-auto px-4">
            <span data-promptui-id="promptui-components-site-footer-span-5" className="brand-mark">ID</span>
            <span><b>MK AIR</b><small>ID CUP 2026</small></span>
          </div>
          <p>Celebrating community, competition and the spirit of cricket in Milton Keynes.</p>
        </div>
        <div data-promptui-id="promptui-components-site-footer-div-10" className="max-w-7xl mx-auto px-4">
          <b>Explore</b>
          <Link data-promptui-id="promptui-components-site-footer-Link-12" href="/fixtures" className="transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95">Fixtures</Link>
          <Link data-promptui-id="promptui-components-site-footer-Link-13" href="/teams" className="transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95">Teams</Link>
          <Link data-promptui-id="promptui-components-site-footer-Link-14" href="/venues" className="transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95">Venues</Link>
          <Link data-promptui-id="promptui-components-site-footer-Link-15" href="/rules" className="transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95">Rules</Link>
        </div>
        <div data-promptui-id="promptui-components-site-footer-div-16" className="max-w-7xl mx-auto px-4">
          <b>Connect</b>
          <a data-promptui-id="promptui-components-site-footer-a-18" href="https://www.instagram.com/mkaircricketclub/" target="_blank" rel="noreferrer" className="transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95"><Instagram size={17}/> Instagram</a>
          <a data-promptui-id="promptui-components-site-footer-a-20" href="https://www.facebook.com/profile.php?id=61590467047263" target="_blank" rel="noreferrer" className="transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95"><Facebook size={17}/> Facebook</a>
          <a data-promptui-id="promptui-components-site-footer-a-22" href="mailto:mkaircricket@gmail.com" className="transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95"><Mail size={17}/> Contact MK AIR</a>
        </div>
      </div>
      <div data-promptui-id="promptui-components-site-footer-div-24" className="site-shell footer-base max-w-7xl mx-auto px-4">
        <span>© 2026 MK AIR Cricket Club</span>
        <Link data-promptui-id="promptui-components-site-footer-Link-26" href="/admin" className="transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95">Management access</Link>
      </div>
    </footer>);
}

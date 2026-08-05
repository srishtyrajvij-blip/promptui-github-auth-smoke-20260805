"use client";
import { useEffect, useState } from "react";
const target = new Date("2026-08-02T16:00:00+01:00").getTime();
function getRemaining() {
    const difference = Math.max(0, target - Date.now());
    return {
        days: Math.floor(difference / 86400000),
        hours: Math.floor((difference / 3600000) % 24),
        mins: Math.floor((difference / 60000) % 60),
        secs: Math.floor((difference / 1000) % 60),
    };
}
export function Countdown() {
    const [remaining, setRemaining] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });
    useEffect(() => {
        const initial = window.setTimeout(() => setRemaining(getRemaining()), 0);
        const timer = window.setInterval(() => setRemaining(getRemaining()), 1000);
        return () => {
            window.clearTimeout(initial);
            window.clearInterval(timer);
        };
    }, []);
    return (<div data-promptui-id="promptui-components-countdown-div-1" className="countdown max-w-7xl mx-auto px-4" aria-label="Countdown to opening match">
      {Object.entries(remaining).map(([label, value]) => (<div data-promptui-id="promptui-components-countdown-div-2" key={label} className="max-w-7xl mx-auto px-4">
          <strong>{String(value).padStart(2, "0")}</strong>
          <span>{label}</span>
        </div>))}
    </div>);
}

"use client";

import { useEffect, useState } from "react";

const APPLICATION_DEADLINE = new Date("2026-12-30T23:59:59").getTime();
const DEADLINE_STORAGE_KEY = "agent-academy-cohort-05-deadline";

function getStoredDeadline() {
  const stored = window.localStorage.getItem(DEADLINE_STORAGE_KEY);

  if (stored) {
    const storedDeadline = Number(stored);
    if (Number.isFinite(storedDeadline)) return storedDeadline;
  }

  const deadline = APPLICATION_DEADLINE;
  window.localStorage.setItem(DEADLINE_STORAGE_KEY, String(deadline));
  return deadline;
}

function getTimeLeft(deadline: number) {
  const remaining = Math.max(0, deadline - Date.now());

  return {
    days: Math.floor(remaining / 86_400_000),
    hours: Math.floor((remaining / 3_600_000) % 24),
    minutes: Math.floor((remaining / 60_000) % 60),
    seconds: Math.floor((remaining / 1_000) % 60),
  };
}

const pad = (value: number) => String(value).padStart(2, "0");

export default function ApplicationCountdown() {
  const [timeLeft, setTimeLeft] = useState({ days: 2, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const deadline = getStoredDeadline();
    const update = () => setTimeLeft(getTimeLeft(deadline));
    update();

    const timer = window.setInterval(update, 1_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <aside className="application-banner" aria-label="Cohort 05 application countdown">
      <div className="application-banner-copy">
        <span className="application-live-dot" aria-hidden="true" />
        <span>COHORT 05</span>
        <strong>APPLICATIONS CLOSE IN</strong>
      </div>
      <div className="application-countdown" role="timer" aria-live="polite">
        <span><b>{pad(timeLeft.days)}</b><small>DAYS</small></span>
        <i aria-hidden="true">:</i>
        <span><b>{pad(timeLeft.hours)}</b><small>HRS</small></span>
        <i aria-hidden="true">:</i>
        <span><b>{pad(timeLeft.minutes)}</b><small>MIN</small></span>
        <i aria-hidden="true">:</i>
        <span><b>{pad(timeLeft.seconds)}</b><small>SEC</small></span>
      </div>
      <a className="application-banner-link" href="#pricing">Apply now <span aria-hidden="true">↗</span></a>
    </aside>
  );
}

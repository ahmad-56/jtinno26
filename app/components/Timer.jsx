import { useEffect, useState } from "react";

const lahoreTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Karachi",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

function countdown(seconds) {
  return [
    Math.floor(seconds / 86400),
    Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60,
    seconds % 60,
  ].map((n) => String(n).padStart(2, "0")).join(":");
}

export default function CountdownTimer({
  targetDate,
  expiredText = "JT Innoventions is Live!",
}) {
  // The homepage is prerendered. Read the clock only after hydration.
  const [now, setNow] = useState(null);
  useEffect(() => {
    let timeout;
    function tick() {
      const time = Date.now();
      setNow(time);
      timeout = window.setTimeout(tick, 1000 - (time % 1000));
    }
    tick();
    return () => window.clearTimeout(timeout);
  }, []);

  const seconds = Math.ceil((Date.parse(targetDate) - now) / 1000);
  const live = now !== null && seconds <= 0;
  let display = "--:--:--";
  if (now !== null) display = live ? lahoreTime.format(now) : countdown(seconds);

  return (
    <div className="event-clock">
      <div
        className="clock-digits"
        role="timer"
        aria-label={live ? "Local time in Lahore" : "Time until the event"}
      >
        {display}
        {live && <span className="clock-zone">PKT</span>}
      </div>
      <p role="status" className="clock-caption">
        {live ? (
          <><span aria-hidden="true" className="live-dot" />{expiredText}</>
        ) : (
          "Days · Hours · Minutes · Seconds"
        )}
      </p>
    </div>
  );
}

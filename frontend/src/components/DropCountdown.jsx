import { useEffect, useState } from "react";
import "./DropCountdown.css";

const DROP_END = new Date("2027-01-07T23:59:59-06:00").getTime();

function getTimeRemaining() {
  const difference = Math.max(0, DROP_END - Date.now());

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
    expired: difference === 0
  };
}

function DropCountdown({ compact = false }) {
  const [time, setTime] = useState(getTimeRemaining);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(getTimeRemaining());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const format = (number) => String(number).padStart(2, "0");

  const units = [
    { label: "DÍAS", value: time.days },
    { label: "HORAS", value: time.hours },
    { label: "MIN", value: time.minutes },
    { label: "SEG", value: time.seconds }
  ];

  return (
    <div
      className={`drop-countdown ${compact ? "drop-compact" : ""}`}
    >
      <div className="drop-countdown-label">
        <span className="drop-live-dot"></span>
        {time.expired ? "DROP FINALIZADO" : "EDICIÓN LIMITADA"}
      </div>

      {time.expired ? (
        <p className="drop-expired">
          Esta colección ha finalizado.
        </p>
      ) : (
        <>
          <p className="drop-countdown-title">
            TIEMPO RESTANTE
          </p>

          <div className="drop-countdown-units">
            {units.map((unit) => (
              <div className="drop-time-box" key={unit.label}>
                <strong>{format(unit.value)}</strong>
                <span>{unit.label}</span>
              </div>
            ))}
          </div>

          {!compact && (
            <p className="drop-end-date">
              Disponible hasta el 7 de enero de 2027
            </p>
          )}
        </>
      )}
    </div>
  );
}

export default DropCountdown;
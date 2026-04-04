import { useState, useEffect } from 'react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function Countdown({ targetDate }: { targetDate: string }) {
  const calculateTimeLeft = (): TimeLeft => {
    const difference = +new Date(targetDate) - +new Date();
    let timeLeft: TimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearTimeout(timer);
  });

  const timerComponents = Object.keys(timeLeft).map((interval) => {
    const value = timeLeft[interval as keyof TimeLeft];
    const label = interval === 'days' ? 'JOURS' : interval === 'hours' ? 'HEURES' : interval === 'minutes' ? 'MIN' : 'SEC';

    return (
      <div key={interval} className="flex flex-col items-center">
        <div className="w-16 h-16 md:w-20 md:h-20 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center mb-2">
          <span className="text-2xl md:text-3xl font-display font-black text-white">
            {value.toString().padStart(2, '0')}
          </span>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-widest text-ink/50">{label}</span>
      </div>
    );
  });

  return (
    <div className="flex justify-center gap-4 md:gap-6">
      {timerComponents}
    </div>
  );
}

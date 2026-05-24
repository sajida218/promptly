"use client";
import { useEffect, useState } from "react";
import { Zap } from "lucide-react";

const MESSAGES = [
  "Initializing prompt engine…",
  "Loading AI models…",
  "Fetching templates…",
  "Almost ready…",
];

export function AppLoader() {
  const [progress, setProgress] = useState(0);
  const [msgIdx, setMsgIdx] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const steps = [
      { target: 25, delay: 0 },
      { target: 55, delay: 400 },
      { target: 80, delay: 900 },
      { target: 100, delay: 1600 },
    ];

    const timers: ReturnType<typeof setTimeout>[] = [];

    steps.forEach(({ target, delay }, i) => {
      timers.push(
        setTimeout(() => {
          setProgress(target);
          if (i < MESSAGES.length) setMsgIdx(i);
        }, delay)
      );
    });

    timers.push(
      setTimeout(() => {
        setVisible(false);
      }, 2400)
    );

    return () => timers.forEach(clearTimeout);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#09090b]"
      style={{
        opacity: progress >= 100 ? 0 : 1,
        transition: "opacity 0.5s ease",
        pointerEvents: progress >= 100 ? "none" : "auto",
      }}
    >
      {/* Background orbs */}
      <div
        className="orb orb-indigo"
        style={{ width: 500, height: 500, top: "10%", left: "30%", opacity: 0.4 }}
      />
      <div
        className="orb orb-purple"
        style={{ width: 300, height: 300, bottom: "20%", right: "25%", opacity: 0.3 }}
      />

      {/* Logo */}
      <div
        className="flex flex-col items-center gap-8"
        style={{
          transform: `translateY(${progress >= 80 ? "-4px" : "0"})`,
          transition: "transform 0.6s ease",
        }}
      >
        <div className="relative">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-2xl shadow-indigo-500/40">
            <Zap className="w-10 h-10 text-white" fill="white" />
          </div>
          {/* Pulse ring */}
          <div
            className="absolute inset-0 rounded-2xl bg-indigo-500/20 animate-ping"
            style={{ animationDuration: "1.5s" }}
          />
        </div>

        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-white mb-1">
            Promptly
          </h1>
          <p className="text-zinc-500 text-sm">The prompt engine for serious creators</p>
        </div>

        {/* Progress bar */}
        <div className="w-56 space-y-3">
          <div className="h-0.5 bg-white/5 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full transition-all duration-700 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p
            className="text-center text-xs text-zinc-600 transition-opacity duration-300"
            key={msgIdx}
          >
            {MESSAGES[msgIdx]}
          </p>
        </div>
      </div>
    </div>
  );
}

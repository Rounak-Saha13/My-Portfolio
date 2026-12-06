"use client";

import { useState } from "react";
import Terminal from "./Terminal";

export default function Hero() {
  const [helloCount, setHelloCount] = useState(0);

  return (
    <section className="pb-10 pt-16">
      <div className="mx-auto grid max-w-[1080px] grid-cols-1 items-center gap-14 px-7 md:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="mb-4 text-base text-muted">
            Full-stack developer, MERN
          </p>
          <h1 className="mb-5 font-display text-[clamp(2.6rem,6.5vw,4.6rem)] font-bold leading-[1.02] tracking-tight">
            <span className="rise-line">
              <span>Rounak</span>
            </span>
            <span className="rise-line">
              <span className="gradient-text">Saha</span>
            </span>
          </h1>
          <p className="mb-8 max-w-[46ch] text-lg text-muted">
            Full-stack, start to finish. I design the interface, build the
            API behind it, and make sure the data holds up under real use.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <a
              href="#work"
              className="rounded-lg bg-gradient-to-r from-violet to-magenta px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-10px_rgba(236,72,153,0.65)]"
            >
              See the work
            </a>
            <button
              type="button"
              onClick={() => setHelloCount((c) => c + 1)}
              className="rounded-lg border border-line px-6 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:border-transparent hover:bg-gradient-to-r hover:from-magenta hover:to-orange hover:text-ink hover:shadow-[0_14px_32px_-10px_rgba(249,115,22,0.6)]"
            >
              Say hello
            </button>
            <a
              href="/resume.pdf"
              download
              className="rounded-lg border border-line px-6 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:border-transparent hover:bg-gradient-to-r hover:from-cyan hover:to-teal hover:text-ink hover:shadow-[0_14px_32px_-10px_rgba(45,212,191,0.6)]"
            >
              The full stack
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-4">
          <div className="relative flex items-center justify-center">
            <div className="absolute inset-0 h-40 w-40 rounded-[30%_70%_65%_35%/42%_42%_58%_58%] bg-gradient-to-br from-violet/25 via-fuchsia/15 to-cyan/20 blur-3xl" />
            <div className="relative flex h-36 w-36 items-center justify-center overflow-hidden rounded-[30%_70%_65%_35%/42%_42%_58%_58%] bg-[linear-gradient(135deg,rgba(168,85,247,0.20),rgba(236,72,153,0.08),rgba(34,211,238,0.12))] p-[1px] shadow-[0_24px_70px_rgba(124,58,237,0.3)]">
              <div
                className="flex h-full w-full items-center justify-center overflow-hidden"
                style={{
                  clipPath:
                    "polygon(33% 0%, 67% 0%, 100% 28%, 100% 72%, 67% 100%, 33% 100%, 0% 72%, 0% 28%)",
                }}
              >
                <img
                  src="/profile.jpg"
                  alt="Rounak Saha"
                  className="h-full w-full object-cover scale-[1.12]"
                  style={{
                    objectPosition: "center center",
                  }}
                />
              </div>
            </div>
          </div>

          <Terminal helloCount={helloCount} />
        </div>
      </div>
    </section>
  );
}
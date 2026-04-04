"use client";

import { Link } from "react-router-dom";
import { ArrowRight, Flame, Star, Globe } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Marquee } from "@/components/ui/marquee";

const teamAvatars = [
  {
    initials: "IP",
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100",
  },
  {
    initials: "JD",
    src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100",
  },
  {
    initials: "MK",
    src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100",
  },
  {
    initials: "SL",
    src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100",
  },
  {
    initials: "AM",
    src: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=100",
  },
];

const stats = [
  { icon: Flame, label: "ÉVÉNEMENTS RÉALISÉS", value: "150+" },
  { icon: Star, label: "CLIENTS VIP SATISFAITS", value: "5000+" },
  { icon: Globe, label: "RAYONNEMENT GLOBAL", value: "100%" },
];

function AvatarStack() {
  return (
    <div className="flex -space-x-3">
      {teamAvatars.map((member, i) => (
        <Avatar
          className="size-12 border-2 border-primary bg-neutral-800"
          key={member.initials}
          style={{ zIndex: teamAvatars.length - i }}
        >
          <AvatarImage alt={`Team member ${i + 1}`} src={member.src} />
          <AvatarFallback className="bg-neutral-700 text-white text-xs">
            {member.initials}
          </AvatarFallback>
        </Avatar>
      ))}
    </div>
  );
}

function StatsMarquee() {
  return (
    <Marquee
      className="border-white/10 border-y bg-black/30 py-2 backdrop-blur-sm [--duration:30s] [--gap:2rem]"
      pauseOnHover
      repeat={4}
    >
      {stats.map((stat) => (
        <div
          className="flex items-center gap-3 whitespace-nowrap"
          key={stat.label}
        >
          <span className="font-bold font-mono text-primary text-sm tracking-wide">
            {stat.value}
          </span>
          <span className="font-medium font-mono text-sm text-white/70 uppercase tracking-[0.15em]">
            {stat.label}
          </span>
          <stat.icon className="w-4 h-4 text-primary/60" />
        </div>
      ))}
    </Marquee>
  );
}

export default function DemoHero() {
  return (
    <section className="relative flex min-h-[80vh] w-full flex-col items-start justify-end rounded-[3rem] overflow-hidden">
      <div
        className="absolute inset-0 bg-center bg-cover"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1541746972996-4e0b0f43e02a?auto=format&fit=crop&q=80&w=1920)",
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative z-10 w-full max-w-4xl px-4 text-white sm:px-8 lg:px-16 mb-8">
        <div className="space-y-4">
          <AvatarStack />
          <StatsMarquee />
        </div>
      </div>
      <div className="relative z-10 w-full px-4 pb-16 sm:px-8 sm:pb-24 lg:px-16 lg:pb-20">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end">
          <div className="w-full space-y-4 sm:w-2/3">
            <h1 className="font-medium text-4xl text-white leading-[1.1] tracking-tight sm:text-5xl md:text-6xl">
              Plus qu'une <span className="text-primary">marque</span>,
              <br />
              <span className="text-white">Un Style de Vie — Montréal</span>
            </h1>
            <Link to="/events">
              <Button className="rounded-none py-0 pr-0 font-normal text-black text-lg bg-primary hover:bg-primary/90">
                <span className="px-6">Découvrir l'Expérience</span>
                <span className="border-black/20 border-l p-3">
                  <ArrowRight />
                </span>
              </Button>
            </Link>
          </div>
          <div className="w-full sm:w-1/3">
            <p className="text-base text-primary italic sm:text-right md:text-xl">
              Nous élevons vos soirées en expériences mémorables. De la conception à la réalisation, Ivoire Production redéfinit l'excellence.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

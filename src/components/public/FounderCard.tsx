import Image from "next/image";
import Link from "next/link";
import { Award, ArrowRight, CheckCircle2 } from "lucide-react";
import { ACADEMY_INFO } from "@/data/academy";

interface FounderCardProps {
  compact?: boolean;
}

export function FounderCard({ compact = false }: FounderCardProps) {
  const { founder } = ACADEMY_INFO;

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
      <div className="lg:col-span-5">
        <div className="relative mx-auto max-w-md overflow-hidden rounded-2xl border border-gold-500/30 bg-navy-900 shadow-xl">
          <div className="aspect-[5/6] relative w-full">
            <Image
              src={founder.imageSrc}
              alt={founder.imageAlt}
              fill
              className="object-cover object-[50%_18%] contrast-[1.03] saturate-[1.04] brightness-[0.99]"
              sizes="(max-width: 1024px) 100vw, 420px"
              priority
            />
          </div>
          <div className="border-t border-gold-500/20 bg-navy-950/95 px-6 py-4">
            <p className="font-serif text-lg font-semibold text-white">
              {founder.name}
            </p>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-gold-400">
              {founder.title} • {founder.university}
            </p>
          </div>
        </div>
      </div>

      <div className="lg:col-span-7 space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-cream-50 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-navy-900">
          <Award className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
          <span>Meet the Founder</span>
        </div>

        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy-900 leading-tight">
          Led by {founder.name}, Two-Time Wits Computer Science Graduate
        </h2>

        <div className="space-y-4 text-base leading-relaxed text-slate-600">
          {(compact ? founder.bio.slice(0, 2) : founder.bio).map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <ul className="grid gap-3 sm:grid-cols-2 pt-2">
          {founder.credentials.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2.5 rounded-xl border border-navy-900/10 bg-cream-50/70 px-4 py-3 text-sm font-medium text-navy-900"
            >
              <CheckCircle2 className="h-4 w-4 text-gold-600 shrink-0" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {compact && (
          <div className="pt-2">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-gold-600 transition-colors"
            >
              <span>Read full founder profile</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

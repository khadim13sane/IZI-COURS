'use client';

import Link from 'next/link';
import {
  useState,
  type ButtonHTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
} from 'react';
import { cn } from '@/lib/utils';

/* DaradjiSN palette (same as the Daraji PWA and its B2 logo). */
const NAVY_GRADIENT =
  'radial-gradient(60% 50% at 12% 8%, rgba(232,93,63,0.16), transparent 70%),' +
  'radial-gradient(55% 45% at 92% 96%, rgba(245,158,11,0.12), transparent 70%),' +
  'linear-gradient(160deg, #0B1026 0%, #131B3A 100%)';

/** The B2 "D-en-paliers" logo, inline so it works on every izikit domain. */
export function DaradjiLogo({ size = 40, idSuffix }: { size?: number; idSuffix: string }) {
  const clip = `drj-d-${idSuffix}`;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      width={size}
      height={size}
      aria-hidden
      className="shrink-0"
    >
      <rect width="100" height="100" rx="22" fill="#15173A" />
      <clipPath id={clip}>
        <path d="M23 19H48C68 19 82 32 82 50S68 81 48 81H23Z" />
      </clipPath>
      <rect x="23" y="19" width="59" height="12.875" clipPath={`url(#${clip})`} fill="#EA5F43" />
      <rect
        x="23"
        y="35.375"
        width="59"
        height="12.875"
        clipPath={`url(#${clip})`}
        fill="#F39C12"
      />
      <rect x="23" y="51.75" width="59" height="12.875" clipPath={`url(#${clip})`} fill="#F2AE35" />
      <rect
        x="23"
        y="68.125"
        width="59"
        height="12.875"
        clipPath={`url(#${clip})`}
        fill="#F7BC45"
      />
    </svg>
  );
}

function Brand({ idSuffix, size }: { idSuffix: string; size: number }) {
  return (
    <Link href="/" className="inline-flex items-center gap-3 rounded-lg text-white">
      <DaradjiLogo size={size} idSuffix={idSuffix} />
      <span className="text-lg font-semibold tracking-tight">DaradjiSN</span>
    </Link>
  );
}

function BrandPanel() {
  const levels = [
    { label: '6e', className: 'bg-[#FBD3C9] text-[#9A3412]' },
    { label: '3e', className: 'bg-[#FDE7B0] text-[#92400E]' },
    { label: 'Tle', className: 'bg-white text-[#131B3A]' },
  ];
  return (
    <aside
      className="relative hidden min-h-screen flex-col justify-between overflow-hidden p-12 lg:flex"
      style={{ background: NAVY_GRADIENT }}
    >
      <Brand idSuffix="panel" size={44} />
      <div className="max-w-xl">
        <h2
          className="leading-tight font-bold text-white"
          style={{ fontSize: 'clamp(2rem, 3.2vw, 3rem)' }}
        >
          Tout ton programme scolaire, toujours dans ta poche.
        </h2>
        <p className="mt-5 max-w-[420px] text-base leading-relaxed text-[#CBD5E1]">
          Leçons en mode papier, exercices corrigés étape par étape, quiz et annales du BFEM &amp;
          BAC. Accessible partout au Sénégal, même hors ligne.
        </p>
        <div className="mt-10 flex items-center gap-4">
          <div className="flex -space-x-2" aria-hidden>
            {levels.map((l) => (
              <span
                key={l.label}
                className={cn(
                  'flex size-9 items-center justify-center rounded-full text-xs font-bold ring-2 ring-[#131B3A]',
                  l.className,
                )}
              >
                {l.label}
              </span>
            ))}
          </div>
          <p className="text-sm text-[#CBD5E1]">
            Conforme au programme officiel du Sénégal · 100 % mobile
          </p>
        </div>
      </div>
      <p className="text-xs text-[#94A3B8]">© 2026 DaradjiSN. Tous droits réservés.</p>
    </aside>
  );
}

/** Split-screen 50/50 on desktop; compact navy header + white form on mobile. */
export function AuthCard({
  title,
  subtitle,
  children,
  footer,
  tabs,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
  tabs?: ReactNode;
}) {
  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-2">
      <BrandPanel />
      <div className="flex min-h-screen flex-col">
        <header className="px-5 py-4 lg:hidden" style={{ background: NAVY_GRADIENT }}>
          <Brand idSuffix="mobile" size={32} />
        </header>
        <main className="flex flex-1 items-start justify-center px-5 py-8 sm:items-center sm:py-12">
          <div className="w-full max-w-[420px]">
            <h1 className="text-center text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              {title}
            </h1>
            {subtitle && <p className="mt-2 text-center text-sm text-[#64748B]">{subtitle}</p>}
            {tabs && <div className="mt-6">{tabs}</div>}
            <div className="mt-6">{children}</div>
            {footer && <div className="mt-6 text-center text-sm text-[#64748B]">{footer}</div>}
          </div>
        </main>
      </div>
    </div>
  );
}

/** Pill segmented control between /login and /signup. */
export function AuthTabs({ active, query }: { active: 'login' | 'signup'; query?: string }) {
  const items = [
    { key: 'login', href: '/login', label: 'Se connecter' },
    { key: 'signup', href: '/signup', label: 'Créer un compte' },
  ] as const;
  return (
    <nav
      aria-label="Connexion ou inscription"
      className="grid grid-cols-2 gap-1 rounded-xl bg-[#F1F5F9] p-1"
    >
      {items.map((item) => {
        const isActive = item.key === active;
        return (
          <Link
            key={item.key}
            href={query ? `${item.href}?${query}` : item.href}
            aria-current={isActive ? 'page' : undefined}
            className={cn(
              'flex min-h-10 items-center justify-center rounded-lg text-sm font-semibold transition-colors',
              isActive
                ? 'bg-white text-[#0F172A] shadow-sm'
                : 'text-[#64748B] hover:text-[#0F172A]',
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

const ICONS = {
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  lock: (
    <>
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </>
  ),
  key: (
    <>
      <circle cx="7.5" cy="15.5" r="4.5" />
      <path d="m10.7 12.3 9.3-9.3M17 6l3 3M14 9l2 2" />
    </>
  ),
} as const;

export type AuthIcon = keyof typeof ICONS;

function Icon({ name }: { name: AuthIcon }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {ICONS[name]}
    </svg>
  );
}

const INPUT_CLASS =
  'min-h-12 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] pl-11 text-base font-normal text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#E85D3F] focus:bg-white focus:ring-4 focus:ring-[#E85D3F]/15 focus:outline-none sm:text-sm';

/** Clean field with a thin icon; `type="password"` adds a show/hide eye. */
/** Liste déroulante aux couleurs des champs de connexion (même libellé, même bordure). */
export function AuthSelect({
  label,
  hint,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="flex flex-col gap-1.5 text-sm font-medium text-[#334155]">
        <span>
          {label}
          {props.required && <span className="text-[#E85D3F]"> *</span>}
        </span>
        <select {...props} className={cn(INPUT_CLASS, 'px-4')}>
          {children}
        </select>
      </label>
      {hint && <span className="text-xs text-[#64748B]">{hint}</span>}
    </div>
  );
}

export function AuthField({
  label,
  icon,
  hint,
  type = 'text',
  aside,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  icon: AuthIcon;
  hint?: string;
  aside?: ReactNode;
}) {
  const [visible, setVisible] = useState(false);
  const isPassword = type === 'password';
  return (
    <div className="flex flex-col gap-1.5">
      <label className="flex flex-col gap-1.5 text-sm font-medium text-[#334155]">
        <span>
          {label}
          {props.required && <span className="text-[#E85D3F]"> *</span>}
        </span>
        <span className="relative block">
          <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-[#94A3B8]">
            <Icon name={icon} />
          </span>
          <input
            {...props}
            type={isPassword && visible ? 'text' : type}
            className={cn(INPUT_CLASS, isPassword ? 'pr-12' : 'pr-4')}
          />
          {isPassword && (
            <button
              type="button"
              onClick={() => setVisible((v) => !v)}
              aria-label={visible ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
              aria-pressed={visible}
              className="absolute inset-y-0 right-1 flex w-10 cursor-pointer items-center justify-center rounded-lg text-[#94A3B8] hover:text-[#334155] focus-visible:outline-2 focus-visible:outline-[#E85D3F]"
            >
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                <circle cx="12" cy="12" r="3" />
                {visible && <path d="M3 3l18 18" />}
              </svg>
            </button>
          )}
        </span>
      </label>
      {hint && <span className="text-xs text-[#64748B]">{hint}</span>}
      {aside}
    </div>
  );
}

/** Full-width coral submit button with a spinner while busy. */
export function AuthSubmit({
  busy,
  busyLabel,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { busy: boolean; busyLabel: string }) {
  return (
    <button
      type="submit"
      {...props}
      disabled={busy || props.disabled}
      aria-busy={busy}
      className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#E85D3F] px-4 text-base font-semibold text-white shadow-sm transition-colors hover:bg-[#D94E32] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E85D3F] disabled:cursor-not-allowed disabled:opacity-70"
    >
      {busy && (
        <svg aria-hidden viewBox="0 0 24 24" width="18" height="18" className="animate-spin">
          <circle
            cx="12"
            cy="12"
            r="9"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.3"
            strokeWidth="3"
          />
          <path
            d="M21 12a9 9 0 0 0-9-9"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      )}
      {busy ? busyLabel : children}
    </button>
  );
}

export function GoogleButton({ next = '/dashboard' }: { next?: string | undefined }) {
  return (
    <a
      href={`/api/auth/oauth/google/start?next=${encodeURIComponent(next)}`}
      className="flex min-h-12 items-center justify-center gap-3 rounded-xl border border-[#E2E8F0] bg-white px-4 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E85D3F]"
    >
      <svg aria-hidden width="18" height="18" viewBox="0 0 48 48">
        <path
          fill="#EA4335"
          d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"
        />
        <path
          fill="#4285F4"
          d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.7c4.3-4 6.9-9.9 6.9-17.1z"
        />
        <path
          fill="#FBBC05"
          d="M10.5 28.7a14.5 14.5 0 0 1 0-9.4l-7.9-6.1a24 24 0 0 0 0 21.6l7.9-6.1z"
        />
        <path
          fill="#34A853"
          d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.7c-2.1 1.4-4.9 2.3-8.5 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"
        />
      </svg>
      Continuer avec Google
    </a>
  );
}

export function Divider({ children }: { children: ReactNode }) {
  return (
    <div className="my-6 flex items-center gap-3 text-[11px] font-medium tracking-wider text-[#94A3B8] uppercase">
      <span className="h-px flex-1 bg-[#E2E8F0]" />
      {children}
      <span className="h-px flex-1 bg-[#E2E8F0]" />
    </div>
  );
}

/** "OU CONTINUER AVEC" + Google, rendered only when Google is configured. */
export function GoogleSection({ enabled, next }: { enabled: boolean; next?: string }) {
  if (!enabled) return null;
  return (
    <>
      <Divider>ou continuer avec</Divider>
      <GoogleButton next={next} />
    </>
  );
}

/** Coral text link used under fields and in footers. */
export const authLinkClass =
  'font-medium text-[#E85D3F] hover:text-[#D94E32] hover:underline focus-visible:outline-2 focus-visible:outline-[#E85D3F] rounded';

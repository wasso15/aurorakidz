import type { ReactNode } from 'react'

function Line({ children, width = 2.4 }: { children: ReactNode; width?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  )
}

export const ArrowIcon = () => <Line><path d="M5 12h14M13 6l6 6-6 6" /></Line>
export const CheckIcon = () => <Line><path d="M5 12l5 5 9-10" /></Line>
export const ChevronIcon = () => <Line><path d="M6 9l6 6 6-6" /></Line>
export const CloseIcon = () => <Line><path d="M6 6l12 12M18 6L6 18" /></Line>
export const MenuIcon = () => <Line><path d="M4 8h16M4 16h16" /></Line>
export const MailIcon = () => <Line width={2}><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M4 7l8 6 8-6" /></Line>
export const PersonIcon = () => <Line width={2}><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></Line>

export const PauseIcon = () => <Line width={3}><path d="M8 5v14M16 5v14" /></Line>

export const PlayIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z" />
  </svg>
)

export const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 .9-2.3c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.7 1.2 1.6 2 1.1 1 2 1.3 2.3 1.4.3.1.5.1.6-.1l.8-1c.2-.2.4-.2.6-.1l2 1c.2.1.4.2.5.3 0 .1 0 .6-.3 1.2z" />
  </svg>
)

/** Aurora Kidz logo (public/logo.png). Decorative here: the link around it carries the name. */
export const LogoMark = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="/logo.png" alt="" width={560} height={433} />
)

const features = {
  team: <><circle cx="9" cy="8" r="3.2" /><path d="M3 20a6 6 0 0 1 12 0M16 5.2a3.2 3.2 0 0 1 0 5.6M18 14.6a6 6 0 0 1 3 5.4" /></>,
  heart: <path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10z" />,
  shield: <><path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z" /><path d="M9 12l2 2 4-4" /></>,
  code: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16" />,
  robot: <><rect x="5" y="8" width="14" height="11" rx="3" /><path d="M12 8V4M9 13h.01M15 13h.01M9.5 16.5h5M2 13v3M22 13v3" /></>,
  spark: <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z" />,
  pencil: <path d="M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3" />,
  target: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" /></>,
  compass: <><circle cx="12" cy="12" r="9" /><path d="M15.500 8.500l-2 5-5 2 2-5z" /></>,
  search: <><circle cx="11" cy="11" r="6" /><path d="M20 20l-4.500-4.500" /></>,
  screen: <path d="M3 5h18v11H3zM8 20h8M12 16v4" />,
  cap: <path d="M2 9l10-5 10 5-10 5zM6 11.500V16c2 2 10 2 12 0v-4.500" />,
  flask: <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.800 3h10.400a2 2 0 0 0 1.800-3l-5-9V3" />,
  chart: <path d="M5 20V10M12 20V4M19 20v-7" />,
  book: <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21a2 2 0 0 0 2 2h13" />,
  eye: <><path d="M2 12s3.600-7 10-7 10 7 10 7-3.600 7-10 7-10-7-10-7z" /><circle cx="12" cy="12" r="3" /></>,
  open: <><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 7.500-2" /></>,
  mic: <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></>,
  gift: <><rect x="3" y="8" width="18" height="5" rx="1" /><path d="M5 13v8h14v-8M12 8v13M12 8C10.500 4 7 3.500 7 6s3 2 5 2zM12 8c1.500-4 5-4.500 5-2s-3 2-5 2z" /></>,
}
export type FeatureIconName = keyof typeof features

/** Icon in a rounded square, used at the top of feature tiles. */
export const FeatureIcon = ({ name }: { name: FeatureIconName }) => (
  <span className="ico"><Line width={2}>{features[name]}</Line></span>
)

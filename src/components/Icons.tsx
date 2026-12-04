import type { ReactNode, SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

/** Builds a stroke icon (24x24 viewBox) with the same defaults as the original page. */
function stroke(children: ReactNode, strokeWidth = 2) {
  return (props: IconProps) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} {...props}>
      {children}
    </svg>
  )
}

export const PinIcon = stroke(<><path d="M12 22s-8-7.5-8-13a8 8 0 0 1 16 0c0 5.5-8 13-8 13z" /><circle cx="12" cy="9" r="3" /></>)
export const ClockIcon = stroke(<><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></>)
export const PhoneIcon = stroke(<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />)
export const MailIcon =stroke(<><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 6-10 7L2 6" /></>)
export const BriefcaseIcon = stroke(<><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></>)
export const ArrowRightIcon = stroke(<path d="M5 12h14M13 5l7 7-7 7" />, 2.5)
export const CircleChevronIcon = stroke(<><circle cx="12" cy="12" r="10" /><path d="m10 8 4 4-4 4" /></>)
export const MenuIcon = stroke(<path d="M3 6h18M3 12h18M3 18h18" />)
export const CloseIcon = stroke(<path d="M6 6l12 12M18 6 6 18" />)
export const StarBadgeIcon = stroke(<><path d="M12 15l-3.5 2 1-4L6.5 10.5l4-.3L12 6.5l1.5 3.7 4 .3-3 2.5 1 4z" /><circle cx="12" cy="12" r="10" /></>)
export const ShieldCheckIcon = stroke(<><path d="M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6z" /><path d="m9 12 2 2 4-4" /></>)
export const CheckIcon = stroke(<path d="m5 12 5 5L20 7" />, 3)
export const ArrowUpIcon = stroke(<path d="M12 19V5M5 12l7-7 7 7" />, 2.5)
export const ImageIcon = stroke(<><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="2" /><path d="m21 16-5-5-8 8" /></>, 1.5)
export const CalendarIcon = stroke(<><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18M8 15h2M14 15h2" /></>)

// Service icons (stroke 1.6)
export const BankIcon = stroke(<path d="M3 10h18M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18M12 3l9 5H3z" />, 1.6)
export const ListCheckIcon = stroke(<><path d="M4 6h16M4 12h10M4 18h6" /><path d="m15 17 2 2 4-4" /></>, 1.6)
export const BillIcon = stroke(<><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" /></>, 1.6)
export const DollarIcon = stroke(<path d="M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />, 1.6)
export const ChartIcon = stroke(<><path d="M3 3v18h18" /><path d="M7 15v3M11 11v7M15 13v5M19 7v11" /></>, 1.6)
export const GridPlusIcon = stroke(<><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4z" /><path d="M14 17h6M17 14v6" /></>, 1.6)

// Stat icons (stroke 1.5)
export const MedalIcon = stroke(<><circle cx="12" cy="9" r="6" /><path d="M8.5 14 7 22l5-3 5 3-1.5-8" /></>, 1.5)
export const CashIcon = stroke(<><rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="12" cy="12" r="3" /><path d="M6 12h.01M18 12h.01" /></>, 1.5)
export const CapIcon = stroke(<><path d="M22 10 12 5 2 10l10 5z" /><path d="M6 12v5c3 2 9 2 12 0v-5" /></>, 1.5)
export const ShieldCheckThinIcon = stroke(<><path d="M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6z" /><path d="m9 12 2 2 4-4" /></>, 1.5)

// Credential icons (stroke 1.6)
export const MedalCredIcon = stroke(<><circle cx="12" cy="9" r="6" /><path d="M8.5 14 7 22l5-3 5 3-1.5-8" /></>, 1.6)
export const BookIcon = stroke(<><path d="M4 19V5a2 2 0 0 1 2-2h12v18H6a2 2 0 0 1-2-2z" /><path d="M8 7h6" /></>, 1.6)
export const ShieldIcon = stroke(<path d="M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6z" />, 1.6)
export const CapCredIcon = stroke(<><path d="M22 10 12 5 2 10l10 5z" /><path d="M6 12v5c3 2 9 2 12 0v-5" /></>, 1.6)

// Tool icons
export const QboIcon = stroke(<><circle cx="12" cy="12" r="9" /><path d="M9 8v8M15 8v8M9 12h6" /></>)
export const ExcelIcon = stroke(<><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M3 15h18M9 3v18" /></>)
export const SheetsIcon = stroke(<><rect x="4" y="2" width="16" height="20" rx="2" /><path d="M8 8h8M8 12h8M8 16h8M12 8v12" /></>)
export const DriveIcon = stroke(<path d="M8 3h8l5 9-4 7H7l-4-7z" />)
export const ZoomIcon = stroke(<><rect x="2" y="6" width="14" height="12" rx="2" /><path d="m16 10 6-3v10l-6-3" /></>)
export const SlackIcon = stroke(<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />)

export function LinkedInIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.2 1.5-2.2 2.9V21H9z" />
    </svg>
  )
}

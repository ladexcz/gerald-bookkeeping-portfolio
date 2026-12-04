import type { ComponentType, SVGProps } from 'react'
import * as I from './components/Icons'

type Icon = ComponentType<SVGProps<SVGSVGElement>>

// EDIT: your email address (used by the contact form and email links)
export const MY_EMAIL = 'geraldcahanza1@gmail.com'
// EDIT: your phone number. MY_PHONE is what visitors see; MY_PHONE_LINK is used for tap-to-call (no spaces).
export const MY_PHONE = '+63 930 591 7451'
export const MY_PHONE_LINK = '+639305917451'
// EDIT: replace # with your LinkedIn and OnlineJobs.ph profile links
export const LINKEDIN_URL = 'https://www.linkedin.com/in/geraldcahanza'
export const ONLINEJOBS_URL = '#'

export const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About Me' },
  { href: '#skills', label: 'Skills' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
] as const

// Section ids in page order, used to highlight the current nav link while scrolling.
export const SECTION_IDS: string[] = NAV_LINKS.map((l) => l.href.slice(1))

export interface HeroFeature { icon: Icon; title: string; text: string }
export const HERO_FEATURES: HeroFeature[] = [
  { icon: I.StarBadgeIcon, title: 'QBO Trained', text: 'Completed the Sync2VA QuickBooks Online Masterclass.' },
  { icon: I.ShieldCheckIcon, title: 'Accurate and Reliable', text: '5+ years handling public funds and audits.' },
  { icon: I.ClockIcon, title: 'US Hours Ready', text: 'Full-time and available during EST business hours.' },
]

export const CHECKLIST: string[] = [
  'Bank feed transactions categorized',
  'Bank account reconciled',
  'Credit card reconciled',
  'AP bills and AR invoices reviewed',
  'P&L and Balance Sheet prepared',
]

export interface Service { icon: Icon; title: string; text: string; items: string[] }
export const SERVICES: Service[] = [
  {
    icon: I.BankIcon,
    title: 'Bank and Credit Card Reconciliation',
    text: 'I match your QBO records with your bank and credit card statements every month.',
    items: ['Monthly bank and credit card reconciliations', 'Finding missing, duplicate, or wrong entries', 'Reconciliation discrepancy review'],
  },
  {
    icon: I.ListCheckIcon,
    title: 'Bank Feed and Transaction Categorization',
    text: 'I review your bank feeds and record each transaction to the right account.',
    items: ['Categorizing income and expenses', 'Matching transactions to bills and invoices', 'Creating bank rules for repeat transactions'],
  },
  {
    icon: I.BillIcon,
    title: 'Accounts Payable (AP)',
    text: 'I keep track of what your business owes so bills are paid on time.',
    items: ['Entering vendor bills', 'Recording bill payments', 'AP Aging review and vendor setup'],
  },
  {
    icon: I.DollarIcon,
    title: 'Accounts Receivable (AR)',
    text: 'I help you track who owes you money so you get paid faster.',
    items: ['Creating invoices and sales receipts', 'Recording customer payments and deposits', 'AR Aging review and follow-up lists'],
  },
  {
    icon: I.ChartIcon,
    title: 'Financial Reports',
    text: 'I prepare clear monthly reports so you always know how your business is doing.',
    items: ['Profit and Loss (Income Statement)', 'Balance Sheet', 'Statement of Cash Flows'],
  },
  {
    icon: I.GridPlusIcon,
    title: 'QBO Setup and Cleanup',
    text: 'I set up or organize your QuickBooks Online file the right way.',
    items: ['Chart of Accounts setup', 'Products and services, customers, and vendors', 'Fixing uncategorized and duplicate transactions'],
  },
]

export interface Stat { icon: Icon; value: string; label: string }
export const STATS: Stat[] = [
  { icon: I.MedalIcon, value: '5+', label: 'Years of Bookkeeping Experience' },
  { icon: I.CashIcon, value: '₱1M+', label: 'Yearly Receipts and Disbursements Recorded' },
  { icon: I.CapIcon, value: 'Cum Laude', label: 'MSU-IIT Graduate' },
  { icon: I.ShieldCheckThinIcon, value: 'QBO', label: 'Masterclass Certified (Sync2VA)' },
]

// EDIT: change the percentages (width) to match your confidence level
export interface SkillBar { name: string; note: string; width: string }
export const SKILL_BARS: SkillBar[] = [
  { name: 'QuickBooks Online (QBO)', note: 'Daily workflows', width: '85%' },
  { name: 'Bank and Credit Card Reconciliation', note: 'Monthly close', width: '85%' },
  { name: 'Accounts Payable and Receivable', note: 'Bills, invoices, payments', width: '80%' },
  { name: 'Financial Reports', note: 'P&L, Balance Sheet, Cash Flow', width: '80%' },
  { name: 'Microsoft Excel', note: 'Records and reports', width: '85%' },
]

export interface TagGroup { title: string; gold?: boolean; tags: string[] }
export const TAG_GROUPS: TagGroup[] = [
  {
    title: 'Bookkeeping Knowledge',
    gold: true,
    tags: ['Double-Entry Bookkeeping', 'Debits and Credits', 'Journal Entries', 'Chart of Accounts', 'Accrual and Cash Basis', 'Perpetual Inventory', 'Fixed Assets', "Owner's Equity and Drawings"],
  },
  {
    title: 'QuickBooks Online Tasks',
    tags: ['Bank Feeds and Bank Rules', 'Transaction Matching', 'Invoices and Sales Receipts', 'Bills and Bill Payments', 'Expenses and Checks', 'Receive Payments and Deposits', 'Products and Services', 'Customers and Vendors', 'Transaction Journal Review'],
  },
  {
    title: 'Work Strengths',
    tags: ['Attention to Detail', 'Confidentiality', 'Audit Readiness', 'Clear Communication', 'Quality Checking (QA background)', 'Fast Learner'],
  },
]

// EDIT: put your screenshots in public/images named portfolio-1.png to portfolio-6.png.
// If a picture is missing, a placeholder is shown.
export interface Work { file: string; alt: string; cat: string; title: string; text: string }
export const WORKS: Work[] = [
  { file: 'portfolio-1.png', alt: 'Chart of Accounts setup in QuickBooks Online', cat: 'QBO Setup', title: 'Chart of Accounts Setup', text: 'Created accounts with the correct account type and detail type for a small business.' },
  { file: 'portfolio-2.png', alt: 'Bank reconciliation in QuickBooks Online', cat: 'Reconciliation', title: 'Bank Reconciliation', text: 'Reconciled a bank account to the statement and finished with a $0.00 difference.' },
  { file: 'portfolio-3.png', alt: 'Bills and bill payments in QuickBooks Online', cat: 'Accounts Payable', title: 'Bills and Bill Payments', text: 'Recorded vendor bills and payments, then reviewed the AP Aging report.' },
  { file: 'portfolio-4.png', alt: 'Invoices and customer payments in QuickBooks Online', cat: 'Accounts Receivable', title: 'Invoices and Customer Payments', text: 'Created invoices, received payments, and recorded bank deposits.' },
  { file: 'portfolio-5.png', alt: 'Inventory transactions and transaction journal in QuickBooks Online', cat: 'Inventory', title: 'Inventory Purchases and Sales', text: 'Recorded inventory using the perpetual method and checked each transaction journal.' },
  { file: 'portfolio-6.png', alt: 'Profit and Loss and Balance Sheet reports in QuickBooks Online', cat: 'Reporting', title: 'Financial Statements', text: 'Prepared and reviewed the Profit and Loss and Balance Sheet reports.' },
]

export interface Job { date: string; title: string; org: string; items: string[]; value?: string }
export const JOBS: Job[] = [
  {
    date: '2026 to Present',
    title: 'Bookkeeper Virtual Assistant',
    org: 'US Bookkeeping and QuickBooks Online | Remote',
    items: [
      'Completed the Sync2VA QuickBooks Online Masterclass and Career Accelerator Program',
      'Practiced full bookkeeping cycles in QBO: setup, daily transactions, AP/AR, reconciliation, and reports',
      'Ready to support businesses, startups, and accounting firms full-time during EST hours',
    ],
  },
  {
    date: 'Jul 2024 to Aug 2026',
    title: 'Software Engineer and QA Tester',
    org: 'Lunar Growth Management Solutions | Remote',
    items: ['Tested software and found errors before release', 'Worked remotely with a team using online tools'],
    value: 'a QA mindset for catching duplicates, wrong categories, and reconciliation errors.',
  },
  {
    date: 'Aug 2017 to Dec 2023',
    title: 'SK Treasurer',
    org: 'Sangguniang Kabataan, Barangay Puga-an, Iligan City',
    items: [
      'Recorded over ₱1M in receipts and disbursements every year for 5+ years',
      'Prepared disbursement vouchers, checks, and purchase requests',
      'Handled bank deposits and withdrawals and checked bank statements',
      'Prepared liquidation reports, financial reports, and the yearly budget',
      'Supported Commission on Audit (COA) audits; kept records in Excel',
    ],
    value: 'real experience with cash records, bank checking, documentation, and audit-ready files.',
  },
]

export interface Cred { icon: Icon; title: string; lines: string[] }
export const CERTIFICATIONS: Cred[] = [
  { icon: I.MedalCredIcon, title: 'QuickBooks Online Masterclass', lines: ['Sync2VA | Certificate of Completion, Nov 2026'] },
  { icon: I.BookIcon, title: 'US Bookkeeping Career Accelerator Program', lines: ['Sync2VA | Nov 2026'] },
  { icon: I.ShieldIcon, title: 'COA and Financial Management Trainings', lines: ['Local government finance training'] },
]
export const EDUCATION: Cred[] = [
  { icon: I.CapCredIcon, title: 'BS in Computer Applications', lines: ['Major in Internet of Things, MSU-IIT (2019 to 2023)', 'Cum Laude | Best Thesis Award'] },
]

export interface Step { num: string; title: string; text: string }
export const STEPS: Step[] = [
  { num: '01', title: 'Discovery Call', text: 'We talk about your business, your QBO file, and what you need help with.' },
  { num: '02', title: 'Review and Setup', text: 'I review your Chart of Accounts, bank connections, and open items.' },
  { num: '03', title: 'Daily and Weekly Bookkeeping', text: 'I categorize transactions and record bills, invoices, and payments.' },
  { num: '04', title: 'Month-End Close', text: 'I reconcile your accounts and send you clear monthly reports.' },
]

// EDIT: keep only the tools you really use
export const TOOLS: { icon: Icon; name: string }[] = [
  { icon: I.QboIcon, name: 'QuickBooks Online' },
  { icon: I.ExcelIcon, name: 'Microsoft Excel' },
  { icon: I.SheetsIcon, name: 'Google Sheets' },
  { icon: I.DriveIcon, name: 'Google Drive' },
  { icon: I.ZoomIcon, name: 'Zoom' },
  { icon: I.SlackIcon, name: 'Slack' },
]

export const SERVICE_OPTIONS = [
  'Monthly Bookkeeping',
  'Bank and Credit Card Reconciliation',
  'Transaction Categorization',
  'Accounts Payable and Receivable',
  'Financial Reports',
  'QBO Setup or Cleanup',
  'Other',
]

export const FOOTER_SERVICES = [
  'Reconciliation',
  'Transaction Categorization',
  'Accounts Payable',
  'Accounts Receivable',
  'Financial Reports',
  'QBO Setup and Cleanup',
]

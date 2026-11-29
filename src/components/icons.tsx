/* Heroicons (heroicons.com), by name, so data files can ask for an icon with a plain string.
   Case studies use the 24px outline set at stroke 1.5; stickers use the solid set. */
import {
  ArchiveBoxIcon,
  ArrowDownTrayIcon,
  ArrowPathIcon,
  ArrowTopRightOnSquareIcon,
  ArrowUpTrayIcon,
  ArrowUturnLeftIcon,
  ArrowsRightLeftIcon,
  TrophyIcon,
  BeakerIcon,
  BoltIcon,
  BookOpenIcon,
  CalendarDaysIcon,
  ChartBarIcon,
  ChatBubbleLeftRightIcon,
  CheckCircleIcon,
  ClockIcon,
  CodeBracketIcon,
  CubeIcon,
  CubeTransparentIcon,
  DocumentTextIcon,
  ExclamationTriangleIcon,
  EyeIcon,
  FlagIcon,
  GlobeAltIcon,
  HeartIcon,
  KeyIcon,
  LightBulbIcon,
  LockClosedIcon,
  MagnifyingGlassIcon,
  MapIcon,
  MapPinIcon,
  PencilSquareIcon,
  PhotoIcon,
  PlayIcon,
  PlusCircleIcon,
  QrCodeIcon,
  RocketLaunchIcon,
  ScaleIcon,
  ServerStackIcon,
  ShieldCheckIcon,
  SparklesIcon,
  StarIcon,
  TableCellsIcon,
  UserCircleIcon,
  UserGroupIcon,
  UserIcon,
  UsersIcon,
  ViewfinderCircleIcon,
  WalletIcon,
  WrenchScrewdriverIcon,
  XCircleIcon,
} from "@heroicons/react/24/outline";
import {
  ArchiveBoxIcon as SArchiveBoxIcon,
  BeakerIcon as SBeakerIcon,
  BoltIcon as SBoltIcon,
  BuildingLibraryIcon as SBuildingLibraryIcon,
  BuildingOffice2Icon as SBuildingOffice2Icon,
  ChatBubbleLeftRightIcon as SChatBubbleLeftRightIcon,
  CheckBadgeIcon as SCheckBadgeIcon,
  ClockIcon as SClockIcon,
  FireIcon as SFireIcon,
  MapIcon as SMapIcon,
  MapPinIcon as SMapPinIcon,
  QrCodeIcon as SQrCodeIcon,
  ShieldCheckIcon as SShieldCheckIcon,
  SparklesIcon as SSparklesIcon,
  TrophyIcon as STrophyIcon,
} from "@heroicons/react/24/solid";
import type { ComponentType, SVGProps } from "react";

type HeroIcon = ComponentType<SVGProps<SVGSVGElement> & { title?: string }>;

const outline = {
  // case-study sections
  tldr: BoltIcon,
  background: BookOpenIcon,
  problem: ExclamationTriangleIcon,
  process: PencilSquareIcon,
  product: CubeIcon,
  impact: ChartBarIcon,
  reflections: LightBulbIcon,
  // facts
  role: UserCircleIcon,
  timeline: CalendarDaysIcon,
  team: UserGroupIcon,
  tools: WrenchScrewdriverIcon,
  // general
  user: UserIcon,
  users: UsersIcon,
  check: CheckCircleIcon,
  x: XCircleIcon,
  plus: PlusCircleIcon,
  refresh: ArrowPathIcon,
  warn: ExclamationTriangleIcon,
  heart: HeartIcon,
  bulb: LightBulbIcon,
  flag: FlagIcon,
  star: StarIcon,
  sparkles: SparklesIcon,
  eye: EyeIcon,
  bolt: BoltIcon,
  clock: ClockIcon,
  wallet: WalletIcon,
  shield: ShieldCheckIcon,
  lock: LockClosedIcon,
  key: KeyIcon,
  qr: QrCodeIcon,
  scan: ViewfinderCircleIcon,
  map: MapIcon,
  mapPin: MapPinIcon,
  doc: DocumentTextIcon,
  table: TableCellsIcon,
  chart: ChartBarIcon,
  arrowsIn: ArrowDownTrayIcon,
  arrowsOut: ArrowUpTrayIcon,
  history: ClockIcon,
  search: MagnifyingGlassIcon,
  beaker: BeakerIcon,
  archive: ArchiveBoxIcon,
  dice: CubeTransparentIcon,
  replay: ArrowUturnLeftIcon,
  scale: ScaleIcon,
  code: CodeBracketIcon,
  swap: ArrowsRightLeftIcon,
  globe: GlobeAltIcon,
  photo: PhotoIcon,
  chat: ChatBubbleLeftRightIcon,
  rocket: RocketLaunchIcon,
  server: ServerStackIcon,
  play: PlayIcon,
  link: ArrowTopRightOnSquareIcon,
  trophy: TrophyIcon,
} satisfies Record<string, HeroIcon>;

const solid = {
  fire: SFireIcon,
  trophy: STrophyIcon,
  bolt: SBoltIcon,
  map: SMapIcon,
  mapPin: SMapPinIcon,
  building: SBuildingLibraryIcon,
  office: SBuildingOffice2Icon,
  chat: SChatBubbleLeftRightIcon,
  checkBadge: SCheckBadgeIcon,
  shield: SShieldCheckIcon,
  qr: SQrCodeIcon,
  sparkles: SSparklesIcon,
  beaker: SBeakerIcon,
  clock: SClockIcon,
  archive: SArchiveBoxIcon,
} satisfies Record<string, HeroIcon>;

export type IconName = keyof typeof outline;
export type StickerIconName = keyof typeof solid;

/** An outline heroicon at 1em, inheriting colour. */
export function Icon({ name, className }: { name: IconName; className?: string }) {
  const C = outline[name];
  return <C aria-hidden strokeWidth={1.5} className={`inline-block h-[1em] w-[1em] shrink-0 ${className ?? ""}`} />;
}

export function SolidIcon({ name, className }: { name: StickerIconName; className?: string }) {
  const C = solid[name];
  return <C aria-hidden className={`inline-block h-[1em] w-[1em] shrink-0 ${className ?? ""}`} />;
}

/** GitHub's mark (Octocat in a circle), at 1em, inheriting colour. Heroicons has no brand icons. */
export function GithubMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className={`inline-block h-[1em] w-[1em] shrink-0 ${className ?? ""}`}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

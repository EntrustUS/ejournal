import React from 'react';

/* -------------------------------------------------------------------------- */
/* Glossy dimensional module icons matching the attached reference aesthetic  */
/* -------------------------------------------------------------------------- */

export function PlannerIcon({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="plTop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1FC097" />
          <stop offset="100%" stopColor="#0D856A" />
        </linearGradient>
        <linearGradient id="plBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D7F4EA" />
          <stop offset="100%" stopColor="#B8E7D8" />
        </linearGradient>
      </defs>
      <rect x="6" y="11" width="36" height="31" rx="7.5" fill="url(#plBody)" />
      <path d="M6 18.5C6 14.36 9.36 11 13.5 11H34.5C38.64 11 42 14.36 42 18.5V21H6V18.5Z" fill="url(#plTop)" />
      <rect x="13.5" y="6.5" width="4.2" height="9" rx="2.1" fill="#0B614D" />
      <rect x="30.3" y="6.5" width="4.2" height="9" rx="2.1" fill="#0B614D" />
      <rect x="11.5" y="25.5" width="5.6" height="5.2" rx="1.6" fill="#138E72" />
      <rect x="21.2" y="25.5" width="5.6" height="5.2" rx="1.6" fill="#138E72" />
      <rect x="30.9" y="25.5" width="5.6" height="5.2" rx="1.6" fill="#138E72" />
      <rect x="11.5" y="33.2" width="5.6" height="5.2" rx="1.6" fill="#138E72" />
      <rect x="21.2" y="33.2" width="5.6" height="5.2" rx="1.6" fill="#138E72" />
      <rect x="30.9" y="33.2" width="5.6" height="5.2" rx="1.6" fill="#46B89A" />
    </svg>
  );
}

export function MoodPixelIcon({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="mdFace" cx="38%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#FFE88A" />
          <stop offset="55%" stopColor="#FBC348" />
          <stop offset="100%" stopColor="#EB9B22" />
        </radialGradient>
      </defs>
      <circle cx="24" cy="24" r="18.5" fill="url(#mdFace)" />
      <ellipse cx="18" cy="19.5" rx="2.2" ry="2.8" fill="#7D490D" />
      <ellipse cx="30" cy="19.5" rx="2.2" ry="2.8" fill="#7D490D" />
      <path d="M16.5 28C19 32.8 29 32.8 31.5 28" stroke="#7D490D" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      <ellipse cx="13.8" cy="25.2" rx="2.7" ry="1.6" fill="#F2894B" opacity="0.38" />
      <ellipse cx="34.2" cy="25.2" rx="2.7" ry="1.6" fill="#F2894B" opacity="0.38" />
    </svg>
  );
}

export function RemindersIcon({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="bellGrad" x1="12" y1="8" x2="36" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFC184" />
          <stop offset="48%" stopColor="#F68443" />
          <stop offset="100%" stopColor="#DC5E24" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="9" r="3" fill="#DE6227" />
      <path d="M24 10.2C16.6 10.2 11.8 15.6 11.8 22.8V30.4L7.8 34.8V36.8H40.2V34.8L36.2 30.4V22.8C36.2 15.6 31.4 10.2 24 10.2Z" fill="url(#bellGrad)" />
      <path d="M19 38C19.5 40.9 21.5 42.8 24 42.8C26.5 42.8 28.5 40.9 29 38H19Z" fill="#C94E18" />
      <path d="M16.8 18C17.8 15 19.8 13.4 22 13" stroke="#FFE6CC" strokeWidth="2.4" strokeLinecap="round" opacity="0.72" />
    </svg>
  );
}

export function PaperNotesIcon({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="noteGrad" x1="10" y1="6" x2="38" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4EC6B3" />
          <stop offset="100%" stopColor="#148A7C" />
        </linearGradient>
      </defs>
      <path d="M11 7C11 5.34 12.34 4 14 4H29L39 14V40C39 41.66 37.66 43 36 43H14C12.34 43 11 41.66 11 40V7Z" fill="url(#noteGrad)" />
      <path d="M29 4V11C29 12.66 30.34 14 32 14H39L29 4Z" fill="#C5F2EA" />
      <rect x="16.5" y="20" width="15" height="2.6" rx="1.3" fill="#E9FAF7" />
      <rect x="16.5" y="26.2" width="15" height="2.6" rx="1.3" fill="#E9FAF7" />
      <rect x="16.5" y="32.4" width="10.5" height="2.6" rx="1.3" fill="#E9FAF7" />
    </svg>
  );
}

export function PurpleNotesTileIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="pnGrad" x1="10" y1="6" x2="38" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#B8A9FF" />
          <stop offset="100%" stopColor="#7A6AE8" />
        </linearGradient>
      </defs>
      <rect x="9" y="5" width="30" height="38" rx="6.5" fill="url(#pnGrad)" />
      <rect x="12" y="5" width="4.5" height="38" rx="2" fill="#6353D1" opacity="0.38" />
      <rect x="19" y="15.5" width="14" height="2.6" rx="1.3" fill="#F2EEFF" />
      <rect x="19" y="22" width="14" height="2.6" rx="1.3" fill="#F2EEFF" />
      <rect x="19" y="28.5" width="9" height="2.6" rx="1.3" fill="#F2EEFF" />
    </svg>
  );
}

export function GoalsTrophyIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="trGrad" x1="12" y1="6" x2="36" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE680" />
          <stop offset="55%" stopColor="#FBB434" />
          <stop offset="100%" stopColor="#E18814" />
        </linearGradient>
      </defs>
      <path d="M13 11.5H8.5C8.5 18 11.5 21.5 15.2 22.4" stroke="#EFA020" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      <path d="M35 11.5H39.5C39.5 18 36.5 21.5 32.8 22.4" stroke="#EFA020" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      <path d="M13 8H35V20C35 26.8 30.1 31.4 24 31.4C17.9 31.4 13 26.8 13 20V8Z" fill="url(#trGrad)" />
      <path d="M17 12.5V19C17 22.5 18.8 25.2 21 26.8" stroke="#FFF2B8" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" fill="none" />
      <rect x="20.8" y="30.5" width="6.4" height="6.8" fill="#E69619" />
      <rect x="14" y="36.2" width="20" height="5.2" rx="2.6" fill="#D48110" />
    </svg>
  );
}

export function DashboardIcon({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="db1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9A93F7" />
          <stop offset="100%" stopColor="#655CE0" />
        </linearGradient>
        <linearGradient id="db2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#817CF5" />
          <stop offset="100%" stopColor="#4F46C9" />
        </linearGradient>
      </defs>
      <rect x="8.5" y="23" width="7.2" height="18" rx="3" fill="url(#db1)" />
      <rect x="20.4" y="10" width="7.2" height="31" rx="3" fill="url(#db2)" />
      <rect x="32.3" y="16.5" width="7.2" height="24.5" rx="3" fill="url(#db1)" />
    </svg>
  );
}

export function InventoryBoxIcon({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="boxSideL" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFC76E" />
          <stop offset="100%" stopColor="#EB962F" />
        </linearGradient>
        <linearGradient id="boxSideR" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E68B24" />
          <stop offset="100%" stopColor="#BE6712" />
        </linearGradient>
        <linearGradient id="boxInside" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9E5611" />
          <stop offset="100%" stopColor="#D37E20" />
        </linearGradient>
      </defs>
      {/* Box cavity */}
      <path d="M11 19L24 12.5L37 19L24 25.5L11 19Z" fill="url(#boxInside)" />
      {/* Back left & right open flaps */}
      <path d="M11 19L5.5 14.5L18.5 8L24 12.5L11 19Z" fill="#FFE0A3" />
      <path d="M24 12.5L29.5 8L42.5 14.5L37 19L24 12.5Z" fill="#F8BD65" />
      {/* Box front walls */}
      <path d="M11 19V33.5L24 40.5V25.5L11 19Z" fill="url(#boxSideL)" />
      <path d="M37 19V33.5L24 40.5V25.5L37 19Z" fill="url(#boxSideR)" />
      {/* Front tilted flaps */}
      <path d="M11 19L24 25.5L19.5 31L6.5 24.5L11 19Z" fill="#FFE2A8" />
      <path d="M37 19L24 25.5L28.5 30.8L41.5 24.3L37 19Z" fill="#F6AF4B" />
      {/* Subtle tape mark / parcel highlight */}
      <path d="M16.5 31.8L20.5 33.8" stroke="#FFF2D6" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

export function HomeInventoryIcon({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="roofGrad" x1="8" y1="6" x2="40" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF9E66" />
          <stop offset="100%" stopColor="#DE5626" />
        </linearGradient>
        <linearGradient id="wallGrad" x1="12" y1="20" x2="36" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF8F1" />
          <stop offset="100%" stopColor="#F2DFCF" />
        </linearGradient>
      </defs>
      {/* Chimney */}
      <rect x="30" y="10" width="5.5" height="9" rx="1.2" fill="#E36A39" />
      {/* House body */}
      <rect x="10.5" y="21" width="27" height="21" rx="3" fill="url(#wallGrad)" />
      {/* Pitched roof */}
      <path d="M4.5 23.2L24 7L43.5 23.2H38.2L24 11.4L9.8 23.2H4.5Z" fill="url(#roofGrad)" />
      {/* Door */}
      <rect x="19.5" y="27.5" width="9" height="14.5" rx="2.5" fill="#E57342" />
      {/* Windows */}
      <rect x="13.5" y="25.5" width="4" height="4.2" rx="1" fill="#A0D8C8" />
      <rect x="30.5" y="25.5" width="4" height="4.2" rx="1" fill="#A0D8C8" />
    </svg>
  );
}

export function MeetingsIcon({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="mtFront" x1="10" y1="10" x2="30" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#72C0FF" />
          <stop offset="100%" stopColor="#2679DE" />
        </linearGradient>
        <linearGradient id="mtBack" x1="22" y1="12" x2="42" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8FD0FF" />
          <stop offset="100%" stopColor="#4296F2" />
        </linearGradient>
      </defs>
      <circle cx="31.5" cy="19.5" r="5" fill="url(#mtBack)" />
      <path d="M23.5 37.5C24.2 32.2 27.6 28.8 32.2 28.8C37 28.8 40.8 32 40.8 36.8V38.2H23.5V37.5Z" fill="url(#mtBack)" />
      <circle cx="17.8" cy="17.8" r="6.2" fill="url(#mtFront)" />
      <path d="M7.2 36.8C7.2 30.8 11.8 26.8 17.8 26.8C23.8 26.8 28.4 30.8 28.4 36.8V38.5H7.2V36.8Z" fill="url(#mtFront)" />
    </svg>
  );
}

export function TripPlaneIcon({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="plWing" x1="6" y1="10" x2="42" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#75D0FF" />
          <stop offset="55%" stopColor="#3EA5F7" />
          <stop offset="100%" stopColor="#1D7FE0" />
        </linearGradient>
      </defs>
      <path
        d="M40.6 9.2C39 7.6 35.8 8.3 33.4 10.7L27.5 16.6L12.6 12.2L8.6 16.2L20.8 23.2L14.5 29.5L9.4 28.4L6.8 31L12.8 34.4L16.2 40.4L18.8 37.8L17.7 32.7L24 26.4L31 38.6L35 34.6L30.6 19.7L36.5 13.8C38.9 11.4 42.2 10.8 40.6 9.2Z"
        fill="url(#plWing)"
      />
      <path d="M32 13L37 10.5" stroke="#D1EFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />
    </svg>
  );
}

export function EnvelopesIcon({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="envBody" x1="6" y1="12" x2="42" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFA564" />
          <stop offset="100%" stopColor="#DF622A" />
        </linearGradient>
      </defs>
      <rect x="6" y="12.5" width="36" height="24.5" rx="5" fill="url(#envBody)" />
      <path d="M8 14.5L24 27L40 14.5" stroke="#FFE7D1" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M8 35L19 24.5" stroke="#C94F1C" strokeWidth="1.5" strokeLinecap="round" opacity="0.48" />
      <path d="M40 35L29 24.5" stroke="#C94F1C" strokeWidth="1.5" strokeLinecap="round" opacity="0.48" />
    </svg>
  );
}

export function GoldEnvelopesIcon({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="genv" x1="6" y1="12" x2="42" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFDC75" />
          <stop offset="100%" stopColor="#F29927" />
        </linearGradient>
      </defs>
      <rect x="6" y="12.5" width="36" height="24.5" rx="5" fill="url(#genv)" />
      <path d="M8 14.5L24 27L40 14.5" stroke="#FFF6D6" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="37.5" cy="27.5" r="5" fill="#F8AD32" stroke="#FFF6D6" strokeWidth="1.5" />
      <text x="37.5" y="30" textAnchor="middle" fontSize="6.8" fontWeight="800" fill="#7D4106">£</text>
    </svg>
  );
}

export function WellnessHeartIcon({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="htGrad" cx="35%" cy="28%" r="75%">
          <stop offset="0%" stopColor="#FF9680" />
          <stop offset="52%" stopColor="#FF5249" />
          <stop offset="100%" stopColor="#D72E3A" />
        </radialGradient>
      </defs>
      <path
        d="M24 41C24 41 6.5 30.2 6.5 18C6.5 12.1 11 7.8 16.4 7.8C19.8 7.8 22.6 9.6 24 12.2C25.4 9.6 28.2 7.8 31.6 7.8C37 7.8 41.5 12.1 41.5 18C41.5 30.2 24 41 24 41Z"
        fill="url(#htGrad)"
      />
      <path d="M13 15.5C13.8 13.5 15.5 12.4 17.5 12.2" stroke="#FFD0C6" strokeWidth="2.4" strokeLinecap="round" opacity="0.72" />
    </svg>
  );
}

export function GreetingsGiftIcon({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="gfGrad" x1="8" y1="16" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFD068" />
          <stop offset="100%" stopColor="#EE9020" />
        </linearGradient>
      </defs>
      <rect x="9" y="21.5" width="30" height="19.5" rx="4" fill="url(#gfGrad)" />
      <rect x="6" y="15.5" width="36" height="7.5" rx="2.5" fill="#F9AE34" />
      <rect x="21" y="15.5" width="6" height="25.5" fill="#FFF3D1" />
      <path d="M24 15.5C20 15.5 14.8 13.4 15.2 9.8C15.6 6.6 21.4 7.4 24 15.5Z" fill="#F2942A" />
      <path d="M24 15.5C28 15.5 33.2 13.4 32.8 9.8C32.4 6.6 26.6 7.4 24 15.5Z" fill="#F2942A" />
      <circle cx="24" cy="14.5" r="2.2" fill="#FFF3D1" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Hero tree inside Good Morning card & lush botanical leaf illustrations     */
/* -------------------------------------------------------------------------- */

export function GreetingTreeArt({ className = 'w-16 h-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 116 112" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="trGlow" cx="35%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#B8E882" />
          <stop offset="52%" stopColor="#6FBC4E" />
          <stop offset="100%" stopColor="#3B8232" />
        </radialGradient>
        <radialGradient id="trSideL" cx="32%" cy="32%" r="70%">
          <stop offset="0%" stopColor="#8FD064" />
          <stop offset="100%" stopColor="#34752E" />
        </radialGradient>
        <radialGradient id="trSideR" cx="38%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#7DC258" />
          <stop offset="100%" stopColor="#2D6A29" />
        </radialGradient>
        <linearGradient id="trTrunk" x1="48" y1="54" x2="68" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8E6440" />
          <stop offset="100%" stopColor="#5C3D25" />
        </linearGradient>
      </defs>
      {/* Soft grassy shadow mound */}
      <ellipse cx="58" cy="96" rx="34" ry="8" fill="#A9CFA6" opacity="0.65" />
      {/* Trunk and branches */}
      <path d="M53 95C53.8 78 52.5 64 51 54H65C63.5 64 62.2 78 63 95H53Z" fill="url(#trTrunk)" />
      <path d="M54 71L40 60" stroke="#6E492C" strokeWidth="4.2" strokeLinecap="round" />
      <path d="M62 67L76 56" stroke="#6E492C" strokeWidth="4" strokeLinecap="round" />
      {/* Back shaded canopy clusters */}
      <circle cx="34" cy="54" r="18" fill="url(#trSideL)" />
      <circle cx="82" cy="52" r="19" fill="url(#trSideR)" />
      <circle cx="48" cy="60" r="16" fill="#3D8333" />
      <circle cx="69" cy="59" r="16" fill="#34752D" />
      {/* Upper lush sunlit canopy */}
      <circle cx="41" cy="37" r="17" fill="url(#trSideL)" />
      <circle cx="75" cy="36" r="17" fill="url(#trSideR)" />
      <circle cx="58" cy="31" r="24" fill="url(#trGlow)" />
      {/* Sunlit leaf tuft highlights */}
      <circle cx="48" cy="22" r="10" fill="#CEF29B" opacity="0.5" />
      <circle cx="66" cy="26" r="7" fill="#B5EA82" opacity="0.4" />
      <circle cx="33" cy="46" r="6" fill="#A5E072" opacity="0.38" />
    </svg>
  );
}

export function BotanicalSprig({
  className = '',
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 180 210"
      fill="none"
      className={className}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="spLeafDark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3B8955" />
          <stop offset="100%" stopColor="#154A35" />
        </linearGradient>
        <linearGradient id="spLeafMid" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#65B376" />
          <stop offset="100%" stopColor="#1F6243" />
        </linearGradient>
        <linearGradient id="spLeafLight" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#89C988" />
          <stop offset="100%" stopColor="#2F7950" />
        </linearGradient>
      </defs>
      {/* Main graceful arching stem */}
      <path d="M150 206C124 156 88 94 34 18" stroke="#246344" strokeWidth="2.8" strokeLinecap="round" />
      {/* Top spear leaf */}
      <path d="M36 22C20 12 10 4 8 1C24 6 42 18 46 37C41 32 38 26 36 22Z" fill="url(#spLeafMid)" />
      {/* Left leaf 1 */}
      <path d="M74 74C38 74 14 58 6 40C28 38 56 48 74 74Z" fill="url(#spLeafDark)" />
      <path d="M72 72C48 62 28 52 10 41" stroke="#9BD6A9" strokeWidth="1" opacity="0.55" />
      {/* Right leaf 1 */}
      <path d="M84 82C98 48 118 28 138 22C132 48 114 74 84 82Z" fill="url(#spLeafLight)" />
      <path d="M86 80C104 58 120 42 135 26" stroke="#C5EBC9" strokeWidth="1.05" opacity="0.58" />
      {/* Left leaf 2 */}
      <path d="M108 126C66 132 36 118 20 96C46 90 84 98 108 126Z" fill="url(#spLeafMid)" />
      <path d="M106 124C74 114 46 106 25 99" stroke="#BBE7C2" strokeWidth="1.05" opacity="0.55" />
      {/* Right leaf 2 */}
      <path d="M118 134C138 100 158 84 176 80C168 108 148 128 118 134Z" fill="url(#spLeafDark)" />
      <path d="M120 132C140 112 158 96 172 84" stroke="#85C798" strokeWidth="0.9" opacity="0.5" />
      {/* Lower left accent leaf */}
      <path d="M134 166C104 174 80 168 66 150C90 144 116 148 134 166Z" fill="url(#spLeafLight)" />
    </svg>
  );
}

export function SingleLeafAccent({ className = 'w-12 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 46" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="slGrad" x1="6" y1="36" x2="58" y2="8" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#145843" />
          <stop offset="55%" stopColor="#3B8E5E" />
          <stop offset="100%" stopColor="#7DC183" />
        </linearGradient>
      </defs>
      <path
        d="M8 38C10 18 28 6 58 6C54 26 36 40 12 38C10 38 9 38 8 38Z"
        fill="url(#slGrad)"
      />
      <path d="M10 37C24 25 38 15 55 8" stroke="#C5EBC7" strokeWidth="1.3" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Privacy Shield & Dimensional Padlock Artwork                               */
/* -------------------------------------------------------------------------- */

export function ShieldLockBadge({ className = 'w-16 h-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 82" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="shLeft" x1="12" y1="8" x2="36" y2="76" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3CC499" />
          <stop offset="100%" stopColor="#0E725C" />
        </linearGradient>
        <linearGradient id="shRight" x1="36" y1="8" x2="62" y2="76" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1F9978" />
          <stop offset="100%" stopColor="#08483B" />
        </linearGradient>
      </defs>
      <path d="M36 4L9 14.5V39C9 57 21.4 70.6 36 76V4Z" fill="url(#shLeft)" />
      <path d="M36 4L63 14.5V39C63 57 50.6 70.6 36 76V4Z" fill="url(#shRight)" />
      {/* Subtle inner rim */}
      <path d="M36 9.5L14 18V38.5C14 53.5 24 64.8 36 69.8C48 64.8 58 53.5 58 38.5V18L36 9.5Z" stroke="#9BEAD2" strokeWidth="1" opacity="0.22" />
      <path d="M29 36V30C29 26.1 32.1 23 36 23C39.9 23 43 26.1 43 30V36" stroke="#FAFDFB" strokeWidth="4.4" strokeLinecap="round" />
      <rect x="23.5" y="34.5" width="25" height="20" rx="4.5" fill="#FAFDFB" />
      <circle cx="36" cy="42.5" r="2.7" fill="#0E6F5A" />
      <rect x="34.7" y="44" width="2.6" height="5" rx="1.2" fill="#0E6F5A" />
    </svg>
  );
}

export function HeroPadlockArt({ className = 'w-full max-w-[300px]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 205" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="padShackle" x1="126" y1="14" x2="234" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8DE2C7" />
          <stop offset="40%" stopColor="#35A988" />
          <stop offset="78%" stopColor="#126D58" />
          <stop offset="100%" stopColor="#094236" />
        </linearGradient>
        <linearGradient id="padBody" x1="115" y1="84" x2="240" y2="188" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5CD3B1" />
          <stop offset="28%" stopColor="#219779" />
          <stop offset="78%" stopColor="#0D5949" />
          <stop offset="100%" stopColor="#083B31" />
        </linearGradient>
        <linearGradient id="padSide" x1="226" y1="84" x2="254" y2="188" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#147961" />
          <stop offset="100%" stopColor="#062D25" />
        </linearGradient>
        <linearGradient id="pkLeafA" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6EBB7E" />
          <stop offset="100%" stopColor="#226846" />
        </linearGradient>
        <linearGradient id="pkLeafB" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#94CE8F" />
          <stop offset="100%" stopColor="#358355" />
        </linearGradient>
      </defs>

      {/* Left delicate botanical sprig */}
      <g>
        <path d="M132 184C108 156 84 126 56 84" stroke="#2D7550" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M126 176C90 174 64 158 46 132C76 130 104 146 126 176Z" fill="url(#pkLeafB)" />
        <path d="M108 152C76 140 52 118 42 90C68 96 92 120 108 152Z" fill="url(#pkLeafA)" />
        <path d="M90 128C96 96 94 72 84 52C72 74 74 102 90 128Z" fill="url(#pkLeafB)" />
        <path d="M126 180C102 186 78 182 62 168C82 160 108 164 126 180Z" fill="#4E9E69" opacity="0.88" />
        {/* Delicate center veins */}
        <path d="M122 174C98 160 76 146 50 134" stroke="#C6EDC8" strokeWidth="0.9" opacity="0.6" />
        <path d="M106 150C84 132 64 112 46 94" stroke="#BCE7BE" strokeWidth="0.9" opacity="0.55" />
      </g>

      {/* Right delicate botanical sprig */}
      <g>
        <path d="M236 184C260 154 282 122 308 78" stroke="#2D7550" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M242 176C276 172 304 154 322 126C292 126 264 144 242 176Z" fill="url(#pkLeafB)" />
        <path d="M258 152C290 138 312 114 320 84C294 92 272 118 258 152Z" fill="url(#pkLeafA)" />
        <path d="M276 126C268 94 270 68 282 48C294 70 292 100 276 126Z" fill="url(#pkLeafB)" />
        <path d="M242 180C266 186 290 182 306 168C284 160 260 164 242 180Z" fill="#4E9E69" opacity="0.88" />
        <path d="M246 174C270 158 292 142 318 128" stroke="#C6EDC8" strokeWidth="0.9" opacity="0.6" />
        <path d="M260 150C282 130 302 108 316 88" stroke="#BCE7BE" strokeWidth="0.9" opacity="0.55" />
      </g>

      {/* Ground shadow */}
      <ellipse cx="186" cy="188" rx="84" ry="11" fill="#0A453A" opacity="0.16" />

      {/* Padlock Shackle */}
      <path
        d="M144 92V62C144 35.5 162.8 16 186 16C209.2 16 228 35.5 228 62V92"
        stroke="url(#padShackle)"
        strokeWidth="22"
        strokeLinecap="round"
      />
      <path
        d="M150 62C150 38 166 22 186 22"
        stroke="#B8F5E2"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.65"
      />

      {/* 3D Side depth face */}
      <rect x="210" y="88" width="42" height="98" rx="18" fill="url(#padSide)" />
      {/* Front bevelled padlock body */}
      <rect x="122" y="88" width="118" height="98" rx="20" fill="url(#padBody)" />
      {/* Subtle top edge highlight */}
      <path d="M142 96H220" stroke="#A6F0DA" strokeWidth="3.5" strokeLinecap="round" opacity="0.55" />
      {/* Soft inner recessed bevel */}
      <rect x="131" y="97" width="100" height="80" rx="14" stroke="#99EBD2" strokeWidth="1" opacity="0.16" />
      {/* Crisp white keyhole */}
      <circle cx="181" cy="129" r="11.5" fill="#F0FAF6" />
      <path d="M175.5 135L172.5 158H189.5L186.5 135H175.5Z" fill="#F0FAF6" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Step Strip Icons                                                           */
/* -------------------------------------------------------------------------- */

export function PlayStoreStepIcon({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
      <path d="M4.5 2.5C4 3 3.8 3.8 3.8 4.8v18.4c0 1 .2 1.8.7 2.3l.1.1 10.4-10.4v-.2L4.6 2.4l-.1.1z" fill="#00D2FF" />
      <path d="M18.4 18.5l-3.5-3.5v-.2l3.5-3.5.1.1 4.1 2.4c1.2.7 1.2 1.8 0 2.5l-4.1 2.3-.1-.1z" fill="#FFCE00" />
      <path d="M18.5 18.4L15 14.9 4.5 25.4c.4.4 1.1.5 1.8 0l12.2-7z" fill="#FF3A44" />
      <path d="M18.5 9.6L6.3 2.6c-.7-.4-1.4-.3-1.8 0L15 13.1l3.5-3.5z" fill="#00F076" />
    </svg>
  );
}

export function PhoneCheckStepIcon({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <rect x="8.5" y="3" width="19" height="30" rx="4.5" fill="#0F5F50" />
      <rect x="11" y="7" width="14" height="20.5" rx="2" fill="#E9F7F1" />
      <path d="M14 17.5L16.8 20.4L22 14.2" stroke="#159675" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="18" cy="30" r="1.2" fill="#B2EBD0" />
    </svg>
  );
}

export function StarStepIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="stGrad" x1="10" y1="4" x2="30" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE680" />
          <stop offset="55%" stopColor="#FBB232" />
          <stop offset="100%" stopColor="#E68616" />
        </linearGradient>
      </defs>
      <path
        d="M20 4.5L24.5 13.6L34.5 15L27.2 22L29 32L20 27.2L11 32L12.8 22L5.5 15L15.5 13.6L20 4.5Z"
        fill="url(#stGrad)"
        stroke="#E68816"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M18.5 9.5L16.5 14.2" stroke="#FFF4C2" strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />
    </svg>
  );
}

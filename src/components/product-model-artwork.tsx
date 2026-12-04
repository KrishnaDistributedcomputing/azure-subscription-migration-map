import { useId } from "react";
import type { PlaybookGoal } from "@/lib/platform-playbooks";
import type { ProductUseCase } from "@/lib/product-use-cases";

interface SceneProps {
  id: string;
  item: ProductUseCase;
}

function StarBurst({ x, y, size, color }: { x: number; y: number; size: number; color: string }) {
  const half = size / 2;
  const quarter = size / 5;
  const d = `M ${x} ${y - half} Q ${x} ${y} ${x + quarter} ${y - quarter} Q ${x} ${y} ${x + half} ${y} Q ${x} ${y} ${x + quarter} ${y + quarter} Q ${x} ${y} ${x} ${y + half} Q ${x} ${y} ${x - quarter} ${y + quarter} Q ${x} ${y} ${x - half} ${y} Q ${x} ${y} ${x - quarter} ${y - quarter} Z`;
  return <path d={d} fill={color} />;
}

function BotanicalSprig({ x, y, angle, color }: { x: number; y: number; angle: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path d="M 0 30 Q 8 15 14 0" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M 4 22 C 12 20 18 14 16 8 C 10 10 6 16 4 22 Z" fill={color} />
      <path d="M 6 15 C -2 13 -8 7 -6 1 C 0 3 4 9 6 15 Z" fill={color} />
      <path d="M 12 6 C 18 2 20 -6 16 -10 C 12 -6 10 0 12 6 Z" fill={color} />
    </g>
  );
}

function DownloadsScene({ id }: SceneProps) {
  return (
    <g>
      {/* Background glow and shelf horizon */}
      <circle cx="210" cy="180" r="140" fill={`url(#${id}-accent-glow)`} opacity="0.6" />
      <ellipse cx="320" cy="305" rx="260" ry="24" fill="#322641" opacity="0.08" />

      {/* Decorative botanical accents */}
      <BotanicalSprig x={75} y={190} angle={-25} color="#d7efbe" />
      <BotanicalSprig x={565} y={150} angle={35} color="#d7efbe" />

      {/* Layered Back Card - Checklist */}
      <g transform="translate(325 82) rotate(7)" filter={`url(#${id}-subtle-shadow)`}>
        <rect width="180" height="215" rx="14" fill="#fffbee" stroke="#e8ddfa" strokeWidth="2" />
        <rect x="20" y="24" width="80" height="12" rx="4" fill="#c64364" opacity="0.8" />
        <rect x="20" y="46" width="140" height="4" rx="2" fill="#322641" opacity="0.2" />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} transform={`translate(20 ${68 + i * 26})`}>
            <circle cx="8" cy="6" r="6" fill="#d7efbe" />
            <path d="M 5 6 L 7 8 L 11 4" stroke="#322641" strokeWidth="1.5" strokeLinecap="round" fill="none" />
            <rect x="22" y="3" width={75 + ((i * 13) % 40)} height="6" rx="3" fill="#322641" opacity="0.35" />
          </g>
        ))}
      </g>

      {/* Main Binder / Ebook Cover */}
      <g transform="translate(135 60) rotate(-6)" filter={`url(#${id}-card-shadow)`}>
        {/* Book spine depth */}
        <rect x="-12" y="6" width="18" height="230" rx="4" fill="#281e35" />
        <rect x="-8" y="8" width="12" height="226" rx="3" fill="#7046b8" />
        {/* Cover */}
        <rect width="195" height="230" rx="12" fill="#fffbee" stroke="#ffe0cc" strokeWidth="2" />
        {/* Cover illustration band */}
        <rect x="15" y="16" width="165" height="110" rx="8" fill={`url(#${id}-grad-violet-berry)`} />
        {/* Embossed bakery illustration on cover */}
        <ellipse cx="97" cy="71" rx="44" ry="24" fill="#ffefb9" />
        <path d="M 62 68 Q 97 45 132 68 Q 97 90 62 68 Z" fill="#c64364" opacity="0.85" />
        <path d="M 75 66 Q 85 58 95 66 M 100 66 Q 110 58 120 66" stroke="#fffbee" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        {/* Bookmark ribbon */}
        <path d="M 148 0 L 148 70 L 157 60 L 166 70 L 166 0 Z" fill="#c64364" />
        {/* Cover Typography Bars */}
        <rect x="20" y="142" width="125" height="12" rx="4" fill="#322641" />
        <rect x="20" y="162" width="90" height="8" rx="3" fill="#7046b8" />
        <rect x="20" y="186" width="155" height="4" rx="2" fill="#322641" opacity="0.25" />
        <rect x="20" y="196" width="120" height="4" rx="2" fill="#322641" opacity="0.2" />
        {/* Golden seal pill */}
        <rect x="20" y="208" width="48" height="12" rx="6" fill="#ffefb9" stroke="#ffe0cc" strokeWidth="1" />
      </g>

      {/* Floating Recipe Index Card */}
      <g transform="translate(370 150)" filter={`url(#${id}-subtle-shadow)`}>
        <rect width="170" height="125" rx="10" fill="#fffbee" stroke="#d7efbe" strokeWidth="2" />
        <rect x="14" y="14" width="70" height="10" rx="3" fill="#7046b8" />
        <rect x="14" y="32" width="142" height="3" rx="1.5" fill="#322641" opacity="0.2" />
        <rect x="14" y="42" width="120" height="3" rx="1.5" fill="#322641" opacity="0.2" />
        {/* Mini measurement grid */}
        <rect x="14" y="58" width="40" height="50" rx="6" fill="#e8ddfa" opacity="0.7" />
        <rect x="62" y="58" width="94" height="50" rx="6" fill="#ffe0cc" opacity="0.6" />
        <circle cx="34" cy="83" r="12" fill="#7046b8" opacity="0.3" />
        <path d="M 72 72 H 144 M 72 84 H 132 M 72 96 H 120" stroke="#322641" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
      </g>

      {/* Artisan scoring blade / wooden stylus */}
      <g transform="translate(100 270) rotate(-18)">
        <rect x="0" y="0" width="120" height="14" rx="7" fill="#fedb8b" stroke="#f7b99c" strokeWidth="1.5" />
        <rect x="90" y="3" width="38" height="8" rx="2" fill="#e8ddfa" />
        <circle cx="16" cy="7" r="3" fill="#322641" opacity="0.4" />
      </g>

      {/* Starbursts */}
      <StarBurst x={120} y={55} size={22} color="#ffefb9" />
      <StarBurst x={520} y={90} size={18} color="#ffe0cc" />
      <StarBurst x={490} y={290} size={16} color="#d7efbe" />
    </g>
  );
}

function SocialScene({ id }: SceneProps) {
  return (
    <g>
      {/* Studio halo ring-light glow in background */}
      <circle cx="320" cy="170" r="145" fill="none" stroke="#fffbee" strokeWidth="16" opacity="0.6" />
      <circle cx="320" cy="170" r="145" fill="none" stroke={`url(#${id}-accent-glow)`} strokeWidth="12" opacity="0.7" filter={`url(#${id}-subtle-shadow)`} />
      <ellipse cx="320" cy="320" rx="200" ry="20" fill="#322641" opacity="0.1" />

      {/* Left side: Wireless lavalier microphone & audio cord */}
      <g transform="translate(105 130)" filter={`url(#${id}-subtle-shadow)`}>
        <rect x="25" y="40" width="34" height="52" rx="8" fill="#322641" />
        <rect x="30" y="46" width="24" height="16" rx="4" fill="#7046b8" />
        {/* Mic grille */}
        <circle cx="42" cy="24" r="14" fill="#281e35" stroke="#7046b8" strokeWidth="2" />
        <circle cx="42" cy="24" r="9" fill="#c64364" opacity="0.7" />
        {/* Lapel clip */}
        <rect x="55" y="55" width="8" height="26" rx="3" fill="#fedb8b" />
        {/* Curled audio cable */}
        <path d="M 42 92 C 42 125 15 130 18 165 C 20 185 45 190 60 175" fill="none" stroke="#322641" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
      </g>

      {/* Center Phone Mockup */}
      <g transform="translate(225 35)" filter={`url(#${id}-card-shadow)`}>
        {/* Bezel */}
        <rect width="190" height="295" rx="32" fill="#322641" />
        <rect x="4" y="4" width="182" height="287" rx="28" fill="#281e35" />
        {/* Screen */}
        <rect x="8" y="8" width="174" height="279" rx="24" fill="#fffbee" />

        {/* Dynamic Island / Notch */}
        <rect x="62" y="14" width="66" height="12" rx="6" fill="#322641" />
        <circle cx="112" cy="20" r="2.5" fill="#7046b8" />

        {/* Profile Card Banner */}
        <rect x="18" y="38" width="154" height="68" rx="14" fill={`url(#${id}-grad-violet-berry)`} />
        {/* Creator Avatar with halo ring */}
        <circle cx="95" cy="72" r="24" fill="#fffbee" />
        <circle cx="95" cy="72" r="21" fill="#ffe0cc" />
        <ellipse cx="95" cy="69" rx="10" ry="10" fill="#c64364" />
        <path d="M 83 87 C 83 78 107 78 107 87 Z" fill="#322641" />
        {/* Verified badge */}
        <circle cx="111" cy="84" r="6" fill="#d7efbe" stroke="#fffbee" strokeWidth="1.5" />
        <path d="M 109 84 L 110.5 86 L 114 82" stroke="#322641" strokeWidth="1.5" strokeLinecap="round" fill="none" />

        {/* Creator Name & Bio pills */}
        <rect x="45" y="114" width="100" height="8" rx="4" fill="#322641" />
        <rect x="58" y="126" width="74" height="5" rx="2.5" fill="#7046b8" opacity="0.6" />

        {/* Link in bio offer cards */}
        <g transform="translate(18 142)">
          <rect width="154" height="38" rx="10" fill="#e8ddfa" stroke="#7046b8" strokeWidth="1" />
          <circle cx="22" cy="19" r="11" fill="#c64364" />
          <StarBurst x={22} y={19} size={10} color="#ffefb9" />
          <rect x="40" y="12" width="78" height="6" rx="3" fill="#322641" />
          <rect x="40" y="22" width="50" height="4" rx="2" fill="#7046b8" />
          <circle cx="138" cy="19" r="7" fill="#fffbee" />
          <path d="M 136 16 L 140 19 L 136 22" stroke="#7046b8" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </g>

        <g transform="translate(18 188)">
          <rect width="154" height="38" rx="10" fill="#d7efbe" stroke="#5f8a43" strokeWidth="1" />
          <circle cx="22" cy="19" r="11" fill="#7046b8" />
          <rect x="40" y="12" width="85" height="6" rx="3" fill="#322641" />
          <rect x="40" y="22" width="60" height="4" rx="2" fill="#5f8a43" />
          <circle cx="138" cy="19" r="7" fill="#fffbee" />
          <path d="M 136 16 L 140 19 L 136 22" stroke="#322641" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </g>

        <g transform="translate(18 234)">
          <rect width="154" height="38" rx="10" fill="#ffe0cc" stroke="#f7b99c" strokeWidth="1" />
          <circle cx="22" cy="19" r="11" fill="#c64364" />
          <rect x="40" y="12" width="72" height="6" rx="3" fill="#322641" />
          <rect x="40" y="22" width="45" height="4" rx="2" fill="#c64364" />
          <circle cx="138" cy="19" r="7" fill="#fffbee" />
          <path d="M 136 16 L 140 19 L 136 22" stroke="#c64364" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </g>
      </g>

      {/* Floating social reaction badges */}
      <g transform="translate(450 90)" filter={`url(#${id}-subtle-shadow)`}>
        <rect width="92" height="38" rx="19" fill="#c64364" />
        <path d="M 24 16 C 21 12 15 13 15 18 C 15 24 24 28 24 28 C 24 28 33 24 33 18 C 33 13 27 12 24 16 Z" fill="#fffbee" />
        <rect x="42" y="15" width="36" height="8" rx="4" fill="#ffefb9" />
      </g>

      {/* Soundwave badge */}
      <g transform="translate(460 160)" filter={`url(#${id}-subtle-shadow)`}>
        <rect width="105" height="44" rx="14" fill="#fffbee" stroke="#d7efbe" strokeWidth="2" />
        <circle cx="24" cy="22" r="12" fill="#7046b8" />
        <path d="M 21 18 L 27 22 L 21 26 Z" fill="#ffefb9" />
        {[6, 14, 22, 10, 18, 12].map((h, i) => (
          <rect key={i} x={45 + i * 8} y={22 - h / 2} width="4" height={h} rx="2" fill="#c64364" />
        ))}
      </g>

      {/* Accent foliage */}
      <BotanicalSprig x={485} y={245} angle={15} color="#d7efbe" />
      <StarBurst x={160} y={80} size={20} color="#ffefb9" />
      <StarBurst x={430} y={50} size={16} color="#ffe0cc" />
    </g>
  );
}

function SoftwareScene({ id }: SceneProps) {
  return (
    <g>
      {/* Background ambient oval */}
      <ellipse cx="320" cy="295" rx="270" ry="25" fill="#322641" opacity="0.08" />

      {/* Main Software Dashboard Monitor */}
      <g transform="translate(75 35)" filter={`url(#${id}-card-shadow)`}>
        {/* Frame */}
        <rect width="490" height="280" rx="16" fill="#fffbee" stroke="#e8ddfa" strokeWidth="2" />
        {/* Header Bar */}
        <rect width="490" height="34" rx="16" fill="#322641" />
        <rect y="20" width="490" height="14" fill="#322641" />
        {/* Window controls */}
        <circle cx="22" cy="17" r="4.5" fill="#c64364" />
        <circle cx="36" cy="17" r="4.5" fill="#ffefb9" />
        <circle cx="50" cy="17" r="4.5" fill="#d7efbe" />
        {/* Search / status bar in header */}
        <rect x="180" y="9" width="130" height="16" rx="8" fill="#7046b8" opacity="0.5" />
        <rect x="420" y="11" width="50" height="12" rx="6" fill="#d7efbe" />

        {/* Dashboard Left Column: Kitchen Storage Canisters */}
        <g transform="translate(24 50)">
          <rect width="210" height="205" rx="12" fill="#e8ddfa" opacity="0.4" stroke="#7046b8" strokeWidth="1" />
          <rect x="16" y="14" width="100" height="8" rx="4" fill="#322641" />
          <rect x="16" y="26" width="60" height="4" rx="2" fill="#7046b8" />

          {/* Three Jars representing Pantry Stock */}
          {/* Jar 1: Flour */}
          <g transform="translate(16 42)">
            <rect x="4" y="0" width="42" height="8" rx="3" fill="#ffe0cc" />
            <rect x="0" y="8" width="50" height="85" rx="10" fill="#fffbee" stroke="#322641" strokeWidth="2" />
            {/* Level fill 85% */}
            <rect x="2" y="26" width="46" height="65" rx="8" fill="#ffefb9" />
            <line x1="10" y1="45" x2="40" y2="45" stroke="#322641" strokeWidth="1" strokeDasharray="2 2" opacity="0.4" />
            <rect x="8" y="102" width="34" height="6" rx="3" fill="#322641" />
            <circle cx="25" cy="116" r="4" fill="#d7efbe" />
          </g>

          {/* Jar 2: Olive Oil / Liquid */}
          <g transform="translate(80 42)">
            <rect x="4" y="0" width="42" height="8" rx="3" fill="#fedb8b" />
            <rect x="0" y="8" width="50" height="85" rx="10" fill="#fffbee" stroke="#322641" strokeWidth="2" />
            {/* Liquid level with curve */}
            <path d="M 2 45 Q 25 40 48 45 L 48 91 Q 48 93 46 93 L 4 93 Q 2 93 2 91 Z" fill="#d7efbe" />
            <rect x="8" y="102" width="34" height="6" rx="3" fill="#322641" />
            <circle cx="25" cy="116" r="4" fill="#d7efbe" />
          </g>

          {/* Jar 3: Berry Compote */}
          <g transform="translate(144 42)">
            <rect x="4" y="0" width="42" height="8" rx="3" fill="#e8ddfa" />
            <rect x="0" y="8" width="50" height="85" rx="10" fill="#322641" stroke="#322641" strokeWidth="2" />
            {/* Fill 50% */}
            <rect x="2" y="48" width="46" height="43" rx="8" fill="#c64364" />
            <rect x="8" y="102" width="34" height="6" rx="3" fill="#322641" />
            <circle cx="25" cy="116" r="4" fill="#ffefb9" />
          </g>

          {/* Restock status bar */}
          <rect x="16" y="174" width="178" height="18" rx="9" fill="#fffbee" stroke="#d7efbe" strokeWidth="1.5" />
          <circle cx="27" cy="183" r="5" fill="#5f8a43" />
          <rect x="38" y="180" width="70" height="6" rx="3" fill="#322641" />
          <rect x="145" y="178" width="40" height="10" rx="5" fill="#d7efbe" />
        </g>

        {/* Dashboard Right Column: Real-time Analytics & Threshold Alerts */}
        <g transform="translate(252 50)">
          {/* Top Metric Card: Stock Forecast Trend */}
          <rect width="214" height="110" rx="12" fill="#fffbee" stroke="#ffe0cc" strokeWidth="1.5" />
          <rect x="16" y="14" width="110" height="8" rx="4" fill="#322641" />
          <rect x="16" y="26" width="70" height="5" rx="2.5" fill="#c64364" />

          {/* Trend line graph */}
          <path d="M 20 85 Q 60 70 90 78 T 150 48 T 198 38" fill="none" stroke="#7046b8" strokeWidth="3" strokeLinecap="round" />
          {/* Shaded area under graph */}
          <path d="M 20 85 Q 60 70 90 78 T 150 48 T 198 38 L 198 96 L 20 96 Z" fill={`url(#${id}-grad-violet-cream)`} opacity="0.4" />
          {/* Data Points */}
          <circle cx="90" cy="78" r="4" fill="#c64364" stroke="#fffbee" strokeWidth="2" />
          <circle cx="150" cy="48" r="4" fill="#c64364" stroke="#fffbee" strokeWidth="2" />
          <circle cx="198" cy="38" r="5" fill="#d7efbe" stroke="#322641" strokeWidth="2" />

          {/* Bottom Alerts Card */}
          <g transform="translate(0 122)">
            <rect width="214" height="83" rx="12" fill="#322641" />
            <rect x="16" y="14" width="75" height="8" rx="4" fill="#ffefb9" />
            <rect x="16" y="27" width="120" height="4" rx="2" fill="#fffbee" opacity="0.5" />
            <g transform="translate(16 42)">
              <rect width="182" height="26" rx="8" fill="#7046b8" opacity="0.6" />
              <circle cx="14" cy="13" r="6" fill="#d7efbe" />
              <rect x="28" y="10" width="90" height="6" rx="3" fill="#fffbee" />
              <rect x="135" y="8" width="36" height="10" rx="5" fill="#c64364" />
            </g>
          </g>
        </g>
      </g>

      {/* Decorative measuring spoon and wheat ears */}
      <g transform="translate(520 230) rotate(25)">
        <ellipse cx="25" cy="10" rx="14" ry="10" fill="#fedb8b" stroke="#f7b99c" strokeWidth="2" />
        <rect x="36" y="7" width="60" height="6" rx="3" fill="#fedb8b" />
      </g>
      <BotanicalSprig x={45} y={120} angle={-15} color="#d7efbe" />
      <StarBurst x={570} y={85} size={22} color="#ffefb9" />
    </g>
  );
}

function CommunityScene({ id }: SceneProps) {
  return (
    <g>
      {/* Warm circular pendant light beam */}
      <path d="M 280 0 L 360 0 L 480 320 L 160 320 Z" fill={`url(#${id}-accent-glow)`} opacity="0.3" />

      {/* Round table shadow */}
      <ellipse cx="320" cy="245" rx="200" ry="60" fill="#322641" opacity="0.12" />

      {/* Conference / Coffee table */}
      <g filter={`url(#${id}-card-shadow)`}>
        <ellipse cx="320" cy="235" rx="180" ry="50" fill="#fffbee" stroke="#ffe0cc" strokeWidth="3" />
        <ellipse cx="320" cy="235" rx="150" ry="38" fill="#e8ddfa" opacity="0.5" />
      </g>

      {/* Center table decor: Fresh coffee carafe & cups */}
      <g transform="translate(305 205)">
        <ellipse cx="15" cy="18" rx="14" ry="8" fill="#322641" opacity="0.2" />
        <rect x="6" y="2" width="18" height="20" rx="4" fill="#c64364" />
        <ellipse cx="15" cy="2" rx="9" ry="4" fill="#ffefb9" />
        {/* Steam swirl */}
        <path d="M 12 -4 Q 10 -14 16 -20 Q 22 -26 18 -32" stroke="#fffbee" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.7" />
      </g>

      {/* Five Abstract Diverse Community Avatars seated around */}
      {/* Avatar 1: Top-Left */}
      <g transform="translate(180 120)" filter={`url(#${id}-subtle-shadow)`}>
        <circle cx="30" cy="30" r="26" fill="#7046b8" />
        <ellipse cx="30" cy="26" rx="14" ry="15" fill="#ffe0cc" />
        <path d="M 18 20 Q 30 10 42 20 Z" fill="#322641" />
        <rect x="24" y="22" width="12" height="4" rx="2" fill="#322641" />
        {/* Torso */}
        <path d="M 10 52 C 10 42 50 42 50 52 Z" fill="#c64364" />
      </g>

      {/* Avatar 2: Top-Center */}
      <g transform="translate(290 85)" filter={`url(#${id}-subtle-shadow)`}>
        <circle cx="30" cy="30" r="28" fill="#ffefb9" stroke="#fedb8b" strokeWidth="2" />
        <ellipse cx="30" cy="26" rx="14" ry="15" fill="#ffe0cc" />
        {/* Spectacles */}
        <circle cx="25" cy="25" r="4.5" fill="none" stroke="#322641" strokeWidth="1.5" />
        <circle cx="35" cy="25" r="4.5" fill="none" stroke="#322641" strokeWidth="1.5" />
        <line x1="29.5" y1="25" x2="30.5" y2="25" stroke="#322641" strokeWidth="1.5" />
        {/* Torso */}
        <path d="M 8 54 C 8 42 52 42 52 54 Z" fill="#322641" />
      </g>

      {/* Avatar 3: Top-Right */}
      <g transform="translate(400 120)" filter={`url(#${id}-subtle-shadow)`}>
        <circle cx="30" cy="30" r="26" fill="#d7efbe" />
        <ellipse cx="30" cy="26" rx="14" ry="15" fill="#ffe0cc" />
        {/* Chef headwrap / beret */}
        <ellipse cx="30" cy="15" rx="18" ry="8" fill="#7046b8" />
        {/* Torso */}
        <path d="M 10 52 C 10 42 50 42 50 52 Z" fill="#5f8a43" />
      </g>

      {/* Avatar 4: Bottom-Left (Front) */}
      <g transform="translate(140 205)" filter={`url(#${id}-card-shadow)`}>
        <circle cx="34" cy="34" r="30" fill="#fffbee" stroke="#ffe0cc" strokeWidth="2" />
        <ellipse cx="34" cy="30" rx="16" ry="17" fill="#ffe0cc" />
        <path d="M 20 22 C 24 10 44 10 48 22 Z" fill="#c64364" />
        <path d="M 12 58 C 12 46 56 46 56 58 Z" fill="#7046b8" />
      </g>

      {/* Avatar 5: Bottom-Right (Front) */}
      <g transform="translate(440 205)" filter={`url(#${id}-card-shadow)`}>
        <circle cx="34" cy="34" r="30" fill="#ffe0cc" stroke="#f7b99c" strokeWidth="2" />
        <ellipse cx="34" cy="30" rx="16" ry="17" fill="#ffefb9" />
        <path d="M 22 24 Q 34 16 46 24 Z" fill="#322641" />
        <path d="M 12 58 C 12 46 56 46 56 58 Z" fill="#322641" />
      </g>

      {/* Floating Speech / Idea Bubbles */}
      <g transform="translate(130 50)" filter={`url(#${id}-subtle-shadow)`}>
        <rect width="90" height="36" rx="18" fill="#fffbee" stroke="#d7efbe" strokeWidth="2" />
        <path d="M 175 80 L 165 92 L 180 86 Z" fill="#fffbee" />
        <circle cx="22" cy="18" r="8" fill="#d7efbe" />
        <StarBurst x={22} y={18} size={8} color="#5f8a43" />
        <rect x="36" y="15" width="40" height="6" rx="3" fill="#322641" />
      </g>

      <g transform="translate(425 45)" filter={`url(#${id}-subtle-shadow)`}>
        <rect width="105" height="40" rx="20" fill="#c64364" />
        {/* Lightbulb glyph */}
        <circle cx="24" cy="18" r="8" fill="#ffefb9" />
        <rect x="22" y="24" width="4" height="4" rx="1" fill="#fedb8b" />
        <rect x="42" y="14" width="48" height="6" rx="3" fill="#fffbee" />
        <rect x="42" y="23" width="32" height="4" rx="2" fill="#ffefb9" />
      </g>

      {/* Potted succulent plant in bottom corner */}
      <g transform="translate(70 240)">
        <path d="M 14 30 L 26 30 L 29 10 L 11 10 Z" fill="#f7b99c" stroke="#322641" strokeWidth="1.5" />
        <ellipse cx="20" cy="10" rx="9" ry="3" fill="#322641" />
        <circle cx="16" cy="6" r="6" fill="#d7efbe" />
        <circle cx="24" cy="6" r="6" fill="#5f8a43" />
        <circle cx="20" cy="1" r="5" fill="#d7efbe" />
      </g>

      <StarBurst x={320} y={40} size={22} color="#ffefb9" />
      <StarBurst x={570} y={130} size={16} color="#e8ddfa" />
    </g>
  );
}

function NewsletterScene({ id }: SceneProps) {
  return (
    <g>
      {/* Background shadow for desk plane */}
      <ellipse cx="320" cy="305" rx="260" ry="24" fill="#322641" opacity="0.08" />

      {/* Classic Postal Stamps on the Desk */}
      <g transform="translate(85 220) rotate(-12)" filter={`url(#${id}-subtle-shadow)`}>
        <rect width="60" height="74" rx="4" fill="#fffbee" stroke="#c64364" strokeWidth="2" strokeDasharray="4 2" />
        <rect x="8" y="8" width="44" height="44" rx="3" fill="#e8ddfa" />
        <circle cx="30" cy="30" r="14" fill="#7046b8" />
        <StarBurst x={30} y={30} size={14} color="#ffefb9" />
        <rect x="12" y="58" width="36" height="5" rx="2.5" fill="#322641" opacity="0.5" />
      </g>

      {/* Large Dimensional Open Envelope */}
      <g transform="translate(145 60)" filter={`url(#${id}-card-shadow)`}>
        {/* Envelope back panel */}
        <path d="M 0 50 L 175 0 L 350 50 L 350 220 L 0 220 Z" fill="#e8ddfa" stroke="#7046b8" strokeWidth="2" />
        <path d="M 0 50 L 175 140 L 350 50" fill="#d0beeb" stroke="#7046b8" strokeWidth="2" />

        {/* Crisp Folded Newsletter pulling out */}
        <g transform="translate(30 -25)" filter={`url(#${id}-subtle-shadow)`}>
          <rect width="290" height="210" rx="8" fill="#fffbee" stroke="#ffe0cc" strokeWidth="2" />
          {/* Masthead Banner */}
          <rect x="20" y="16" width="250" height="34" rx="6" fill="#322641" />
          <rect x="36" y="26" width="120" height="12" rx="4" fill="#ffefb9" />
          <rect x="210" y="27" width="46" height="10" rx="5" fill="#c64364" />

          {/* Issue Date & Number Bar */}
          <rect x="20" y="58" width="80" height="6" rx="3" fill="#7046b8" />
          <line x1="20" y1="70" x2="270" y2="70" stroke="#322641" strokeWidth="1" opacity="0.2" />

          {/* Editorial Columns */}
          {/* Column 1 with vignette graphic */}
          <g transform="translate(20 78)">
            <rect width="115" height="62" rx="6" fill={`url(#${id}-grad-violet-cream)`} />
            <circle cx="57" cy="31" r="16" fill="#c64364" />
            <StarBurst x={57} y={31} size={16} color="#ffefb9" />
            <rect y="70" width="115" height="4" rx="2" fill="#322641" opacity="0.4" />
            <rect y="78" width="100" height="4" rx="2" fill="#322641" opacity="0.3" />
            <rect y="86" width="85" height="4" rx="2" fill="#322641" opacity="0.3" />
          </g>

          {/* Column 2 text lines */}
          <g transform="translate(150 78)">
            <rect width="120" height="8" rx="4" fill="#322641" />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <rect key={i} y={16 + i * 12} width={i % 2 === 0 ? 120 : 95} height="4" rx="2" fill="#322641" opacity="0.3" />
            ))}
            {/* Highlighted quote box */}
            <rect y="92" width="120" height="24" rx="4" fill="#d7efbe" opacity="0.6" stroke="#5f8a43" strokeWidth="1" />
            <rect x="10" y="102" width="90" height="4" rx="2" fill="#322641" />
          </g>
        </g>

        {/* Envelope Front Flaps (folded over the paper base) */}
        <path d="M 0 220 L 175 110 L 0 50 Z" fill="#fffbee" stroke="#e8ddfa" strokeWidth="1.5" />
        <path d="M 350 220 L 175 110 L 350 50 Z" fill="#f7f2fc" stroke="#e8ddfa" strokeWidth="1.5" />
        <path d="M 0 220 L 175 125 L 350 220 Z" fill="#fffbee" stroke="#e8ddfa" strokeWidth="2" />

        {/* Crimson Berry Wax Seal stamped on envelope */}
        <g transform="translate(175 125)" filter={`url(#${id}-subtle-shadow)`}>
          <circle cx="0" cy="0" r="22" fill="#c64364" />
          <circle cx="0" cy="0" r="18" fill="#a3314f" stroke="#dc4c70" strokeWidth="1.5" />
          {/* Embossed Leaf Emblem in wax */}
          <path d="M -8 -8 C 0 -14 12 -4 8 8 C 0 14 -12 4 -8 -8 Z" fill="#fffbee" opacity="0.9" />
          <line x1="-5" y1="-5" x2="5" y2="5" stroke="#a3314f" strokeWidth="1.5" />
        </g>
      </g>

      {/* Classic Gold & Violet Fountain Pen */}
      <g transform="translate(460 215) rotate(-35)" filter={`url(#${id}-subtle-shadow)`}>
        <rect x="0" y="4" width="110" height="12" rx="4" fill="#322641" />
        <rect x="30" y="3" width="14" height="14" rx="2" fill="#fedb8b" />
        <rect x="0" y="2" width="22" height="16" rx="4" fill="#7046b8" />
        {/* Gold Nib */}
        <path d="M 110 4 L 132 10 L 110 16 Z" fill="#fedb8b" stroke="#f7b99c" strokeWidth="1" />
        <line x1="114" y1="10" x2="128" y2="10" stroke="#322641" strokeWidth="1" />
        {/* Ink droplet */}
        <circle cx="138" cy="10" r="3" fill="#7046b8" />
      </g>

      {/* Ceramic espresso cup on saucer */}
      <g transform="translate(80 120)">
        <ellipse cx="28" cy="38" rx="28" ry="8" fill="#322641" opacity="0.15" />
        <ellipse cx="28" cy="34" rx="24" ry="6" fill="#fffbee" stroke="#ffe0cc" strokeWidth="1.5" />
        <rect x="14" y="16" width="28" height="18" rx="5" fill="#fffbee" stroke="#ffe0cc" strokeWidth="1.5" />
        <ellipse cx="28" cy="16" rx="14" ry="4" fill="#fedb8b" />
        <ellipse cx="28" cy="16" rx="11" ry="3" fill="#322641" />
        {/* Handle */}
        <path d="M 42 19 C 50 19 50 29 42 29" fill="none" stroke="#fffbee" strokeWidth="3" />
        {/* Steam */}
        <path d="M 26 8 Q 22 0 28 -8" stroke="#ffe0cc" strokeWidth="2" strokeLinecap="round" fill="none" />
      </g>

      <BotanicalSprig x={540} y={90} angle={25} color="#d7efbe" />
      <StarBurst x={130} y={45} size={20} color="#ffefb9" />
    </g>
  );
}

function MarketplaceCoursesScene({ id }: SceneProps) {
  return (
    <g>
      {/* Background shelf glow */}
      <ellipse cx="320" cy="310" rx="270" ry="22" fill="#322641" opacity="0.1" />

      {/* Main 16:9 Masterclass Video Player Card */}
      <g transform="translate(65 45)" filter={`url(#${id}-card-shadow)`}>
        {/* Outer Frame */}
        <rect width="320" height="235" rx="16" fill="#322641" />
        {/* Screen Area */}
        <rect x="6" y="6" width="308" height="223" rx="12" fill={`url(#${id}-grad-violet-berry)`} />

        {/* Video Scenery: Illustrated baking demonstration */}
        <ellipse cx="160" cy="150" rx="95" ry="45" fill="#ffefb9" opacity="0.25" />
        {/* Mixing bowl & Whisk */}
        <path d="M 110 120 C 110 165 210 165 210 120 Z" fill="#fffbee" />
        <ellipse cx="160" cy="120" rx="50" ry="12" fill="#e8ddfa" />
        <line x1="160" y1="120" x2="205" y2="80" stroke="#fedb8b" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="205" cy="80" rx="12" ry="16" fill="none" stroke="#fedb8b" strokeWidth="2.5" />

        {/* Floating Glowing Play Button in center */}
        <g transform="translate(160 115)" filter={`url(#${id}-subtle-shadow)`}>
          <circle cx="0" cy="0" r="28" fill="#fffbee" />
          <circle cx="0" cy="0" r="24" fill="#c64364" />
          <path d="M -6 -11 L 11 0 L -6 11 Z" fill="#ffefb9" />
        </g>

        {/* Header Tag in Video */}
        <rect x="18" y="16" width="90" height="18" rx="9" fill="#322641" opacity="0.8" />
        <circle cx="28" cy="25" r="4" fill="#d7efbe" />
        <rect x="38" y="21" width="60" height="8" rx="4" fill="#fffbee" />

        {/* Video Player Scrubber & Chapter Bar at bottom */}
        <rect x="16" y="200" width="288" height="6" rx="3" fill="#322641" opacity="0.6" />
        <rect x="16" y="200" width="165" height="6" rx="3" fill="#d7efbe" />
        <circle cx="181" cy="203" r="6" fill="#fffbee" stroke="#322641" strokeWidth="2" />
        {/* Chapter break marks */}
        <line x1="80" y1="198" x2="80" y2="208" stroke="#fffbee" strokeWidth="1.5" />
        <line x1="150" y1="198" x2="150" y2="208" stroke="#fffbee" strokeWidth="1.5" />
        <line x1="220" y1="198" x2="220" y2="208" stroke="#fffbee" strokeWidth="1.5" />
      </g>

      {/* Right Column: Stacked Marketplace Lesson Modules */}
      <g transform="translate(405 50)">
        {/* Lesson 1 Card (Active / Selected) */}
        <g filter={`url(#${id}-subtle-shadow)`}>
          <rect width="170" height="62" rx="12" fill="#fffbee" stroke="#c64364" strokeWidth="2" />
          <circle cx="24" cy="31" r="12" fill="#c64364" />
          <path d="M 20 31 L 23 34 L 28 28" stroke="#fffbee" strokeWidth="2" strokeLinecap="round" fill="none" />
          <rect x="44" y="18" width="90" height="8" rx="4" fill="#322641" />
          <rect x="44" y="32" width="60" height="6" rx="3" fill="#7046b8" />
          <rect x="120" y="38" width="38" height="12" rx="6" fill="#ffe0cc" />
        </g>

        {/* Lesson 2 Card */}
        <g transform="translate(0 74)" filter={`url(#${id}-subtle-shadow)`}>
          <rect width="170" height="62" rx="12" fill="#fffbee" stroke="#e8ddfa" strokeWidth="1.5" />
          <circle cx="24" cy="31" r="12" fill="#d7efbe" />
          <path d="M 20 31 L 23 34 L 28 28" stroke="#322641" strokeWidth="2" strokeLinecap="round" fill="none" />
          <rect x="44" y="18" width="80" height="8" rx="4" fill="#322641" />
          <rect x="44" y="32" width="55" height="6" rx="3" fill="#7046b8" />
          <rect x="120" y="38" width="38" height="12" rx="6" fill="#e8ddfa" />
        </g>

        {/* Lesson 3 Card */}
        <g transform="translate(0 148)" filter={`url(#${id}-subtle-shadow)`}>
          <rect width="170" height="62" rx="12" fill="#fffbee" stroke="#e8ddfa" strokeWidth="1.5" />
          <circle cx="24" cy="31" r="12" fill="#e8ddfa" />
          <circle cx="24" cy="31" r="5" fill="#7046b8" />
          <rect x="44" y="18" width="85" height="8" rx="4" fill="#322641" />
          <rect x="44" y="32" width="50" height="6" rx="3" fill="#7046b8" />
          <rect x="120" y="38" width="38" height="12" rx="6" fill="#e8ddfa" />
        </g>
      </g>

      {/* Bottom Artisan French Rolling Pin across table */}
      <g transform="translate(100 290)">
        <rect x="30" y="0" width="220" height="18" rx="9" fill="#fedb8b" stroke="#f7b99c" strokeWidth="1.5" />
        <rect x="0" y="4" width="32" height="10" rx="4" fill="#e8ddfa" />
        <rect x="248" y="4" width="32" height="10" rx="4" fill="#e8ddfa" />
      </g>

      {/* 5-Star Rating Cluster */}
      <g transform="translate(415 282)">
        {[0, 1, 2, 3, 4].map((i) => (
          <StarBurst key={i} x={i * 24} y={0} size={16} color="#ffefb9" />
        ))}
      </g>

      <BotanicalSprig x={590} y={110} angle={25} color="#d7efbe" />
      <StarBurst x={50} y={35} size={20} color="#ffefb9" />
    </g>
  );
}

function TrainingScene({ id }: SceneProps) {
  return (
    <g>
      {/* Classical Laurel Wreath surrounding the background */}
      <g transform="translate(320 160)" opacity="0.35">
        <BotanicalSprig x={-110} y={40} angle={-55} color="#d7efbe" />
        <BotanicalSprig x={-130} y={-40} angle={-15} color="#d7efbe" />
        <BotanicalSprig x={110} y={40} angle={55} color="#d7efbe" />
        <BotanicalSprig x={130} y={-40} angle={15} color="#d7efbe" />
      </g>

      <ellipse cx="320" cy="305" rx="260" ry="24" fill="#322641" opacity="0.08" />

      {/* Left: Open Academy Curriculum Workbook */}
      <g transform="translate(80 70) rotate(-5)" filter={`url(#${id}-card-shadow)`}>
        {/* Hardcover back */}
        <rect width="210" height="210" rx="14" fill="#322641" />
        {/* Page spread */}
        <rect x="8" y="8" width="194" height="194" rx="10" fill="#fffbee" />

        {/* Spiral wire binding rings */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <g key={i} transform={`translate(4 ${18 + i * 26})`}>
            <ellipse cx="6" cy="6" rx="8" ry="4" fill="#fedb8b" stroke="#322641" strokeWidth="1.5" />
          </g>
        ))}

        {/* Section Index Tabs poking out on right */}
        <rect x="198" y="30" width="18" height="28" rx="4" fill="#c64364" />
        <rect x="198" y="70" width="18" height="28" rx="4" fill="#7046b8" />
        <rect x="198" y="110" width="18" height="28" rx="4" fill="#d7efbe" />

        {/* Page Content */}
        <rect x="32" y="24" width="120" height="12" rx="4" fill="#7046b8" />
        <rect x="32" y="44" width="80" height="6" rx="3" fill="#c64364" />
        <line x1="32" y1="58" x2="180" y2="58" stroke="#322641" strokeWidth="1" opacity="0.2" />

        {/* Structured checklist items */}
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(32 ${72 + i * 28})`}>
            <circle cx="7" cy="7" r="6" fill="#e8ddfa" stroke="#7046b8" strokeWidth="1.5" />
            <path d="M 4 7 L 6 9 L 10 5" stroke="#7046b8" strokeWidth="1.5" strokeLinecap="round" fill="none" />
            <rect x="20" y="4" width={90 + (i % 2) * 25} height="6" rx="3" fill="#322641" opacity="0.35" />
          </g>
        ))}
      </g>

      {/* Right: Formal Rolled Diploma / Certificate with Gold Seal */}
      <g transform="translate(325 55) rotate(4)" filter={`url(#${id}-card-shadow)`}>
        {/* Certificate Parchment */}
        <rect width="235" height="185" rx="12" fill="#fffbee" stroke="#ffe0cc" strokeWidth="2" />
        {/* Ornate Guilloche Border */}
        <rect x="10" y="10" width="215" height="165" rx="8" fill="none" stroke="#7046b8" strokeWidth="2" strokeDasharray="6 3" />
        <rect x="14" y="14" width="207" height="157" rx="6" fill="none" stroke="#fedb8b" strokeWidth="1" />

        {/* Academy Crest / Header */}
        <circle cx="117" cy="42" r="18" fill="#7046b8" />
        <StarBurst x={117} y={42} size={18} color="#ffefb9" />

        <rect x="58" y="70" width="120" height="10" rx="5" fill="#322641" />
        <rect x="78" y="86" width="80" height="6" rx="3" fill="#c64364" />

        <line x1="35" y1="104" x2="200" y2="104" stroke="#322641" strokeWidth="1" opacity="0.2" />
        <rect x="45" y="112" width="145" height="4" rx="2" fill="#322641" opacity="0.25" />
        <rect x="55" y="122" width="125" height="4" rx="2" fill="#322641" opacity="0.25" />

        {/* Golden Foil Seal with Silk Ribbon tails */}
        <g transform="translate(117 150)">
          {/* Ribbons */}
          <path d="M -10 6 L -16 35 L -6 28 L 0 35 L 0 6 Z" fill="#c64364" />
          <path d="M 10 6 L 16 35 L 6 28 L 0 35 L 0 6 Z" fill="#a3314f" />
          {/* Gold Medallion */}
          <circle cx="0" cy="0" r="18" fill="#fedb8b" stroke="#f7b99c" strokeWidth="2" />
          <circle cx="0" cy="0" r="14" fill="#ffefb9" />
          <StarBurst x={0} y={0} size={14} color="#7046b8" />
        </g>
      </g>

      {/* Brass Drafting Compass / Calipers in foreground */}
      <g transform="translate(370 240) rotate(15)">
        <circle cx="20" cy="8" r="6" fill="#fedb8b" stroke="#322641" strokeWidth="1.5" />
        <line x1="20" y1="8" x2="5" y2="70" stroke="#fedb8b" strokeWidth="3" strokeLinecap="round" />
        <line x1="20" y1="8" x2="35" y2="70" stroke="#fedb8b" strokeWidth="3" strokeLinecap="round" />
        <circle cx="5" cy="70" r="2" fill="#322641" />
        <circle cx="35" cy="70" r="2" fill="#322641" />
      </g>

      <StarBurst x={100} y={40} size={22} color="#ffefb9" />
      <StarBurst x={570} y={70} size={18} color="#ffe0cc" />
    </g>
  );
}

function ServicesScene({ id }: SceneProps) {
  return (
    <g>
      {/* Background drafting shadow */}
      <ellipse cx="320" cy="305" rx="265" ry="24" fill="#322641" opacity="0.08" />

      {/* Main Drafting Board / Wireframe Scope Blueprint */}
      <g transform="translate(75 45)" filter={`url(#${id}-card-shadow)`}>
        {/* Drafting canvas */}
        <rect width="340" height="240" rx="14" fill="#fffbee" stroke="#e8ddfa" strokeWidth="2" />

        {/* Blueprint Grid Lines */}
        <g opacity="0.15" stroke="#7046b8" strokeWidth="1">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <line key={`h-${i}`} x1="15" y1={25 + i * 30} x2="325" y2={25 + i * 30} />
          ))}
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
            <line key={`v-${i}`} x1={25 + i * 30} y1="15" x2={25 + i * 30} y2="225" />
          ))}
        </g>

        {/* Architectural Wireframe Elements */}
        {/* Header navigation bar block */}
        <rect x="25" y="25" width="290" height="34" rx="6" fill="#322641" />
        <circle cx="45" cy="42" r="7" fill="#c64364" />
        <rect x="62" y="38" width="80" height="8" rx="4" fill="#fffbee" />
        <rect x="235" y="34" width="65" height="16" rx="8" fill="#d7efbe" />

        {/* Hero Section Wireframe Card */}
        <g transform="translate(25 72)">
          <rect width="180" height="85" rx="8" fill="#e8ddfa" stroke="#7046b8" strokeWidth="1.5" />
          <rect x="14" y="16" width="110" height="10" rx="4" fill="#7046b8" />
          <rect x="14" y="32" width="140" height="5" rx="2.5" fill="#322641" opacity="0.3" />
          <rect x="14" y="42" width="120" height="5" rx="2.5" fill="#322641" opacity="0.3" />
          <rect x="14" y="56" width="65" height="16" rx="8" fill="#c64364" />
        </g>

        {/* Media / Imagery box with diagonal crop */}
        <g transform="translate(215 72)">
          <rect width="100" height="85" rx="8" fill="#ffe0cc" stroke="#f7b99c" strokeWidth="1.5" />
          <circle cx="50" cy="42" r="18" fill="#c64364" opacity="0.7" />
          <StarBurst x={50} y={42} size={18} color="#ffefb9" />
        </g>

        {/* Three modular service feature blocks */}
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${25 + i * 100} 170)`}>
            <rect width="90" height="52" rx="6" fill="#fffbee" stroke="#322641" strokeWidth="1.5" />
            <circle cx="16" cy="18" r="6" fill="#d7efbe" />
            <rect x="28" y="14" width="48" height="6" rx="3" fill="#322641" />
            <rect x="12" y="30" width="65" height="4" rx="2" fill="#322641" opacity="0.25" />
            <rect x="12" y="38" width="50" height="4" rx="2" fill="#322641" opacity="0.2" />
          </g>
        ))}
      </g>

      {/* Right Column: Project Milestones Clipboard */}
      <g transform="translate(435 60)" filter={`url(#${id}-subtle-shadow)`}>
        {/* Wooden Clipboard base */}
        <rect width="145" height="205" rx="12" fill="#fedb8b" stroke="#f7b99c" strokeWidth="2" />
        {/* Metal clip */}
        <rect x="42" y="-8" width="60" height="18" rx="5" fill="#322641" />
        <circle cx="72" cy="0" r="4" fill="#fffbee" />

        {/* Document paper */}
        <rect x="10" y="16" width="125" height="175" rx="6" fill="#fffbee" />
        <rect x="20" y="26" width="75" height="8" rx="4" fill="#c64364" />
        <rect x="20" y="38" width="50" height="5" rx="2.5" fill="#7046b8" />

        {/* Milestone Steps with verified checkboxes */}
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(20 ${54 + i * 30})`}>
            <circle cx="8" cy="8" r="7" fill={i < 3 ? "#d7efbe" : "#e8ddfa"} />
            {i < 3 && <path d="M 5 8 L 7 10 L 11 6" stroke="#5f8a43" strokeWidth="2" strokeLinecap="round" fill="none" />}
            <rect x="22" y="4" width={55 + ((i * 11) % 25)} height="6" rx="3" fill="#322641" opacity="0.5" />
            <rect x="22" y="13" width="40" height="3" rx="1.5" fill="#322641" opacity="0.2" />
          </g>
        ))}
      </g>

      {/* Glass Hourglass (Project Sprints / Retainer) */}
      <g transform="translate(480 235)" filter={`url(#${id}-subtle-shadow)`}>
        <rect x="0" y="0" width="36" height="6" rx="3" fill="#322641" />
        <rect x="0" y="44" width="36" height="6" rx="3" fill="#322641" />
        {/* Hourglass bulbs */}
        <path d="M 6 6 L 30 6 L 20 25 L 30 44 L 6 44 L 16 25 Z" fill="#e8ddfa" opacity="0.6" stroke="#7046b8" strokeWidth="1.5" />
        {/* Golden sand */}
        <path d="M 12 18 L 24 18 L 18 25 Z" fill="#ffefb9" />
        <path d="M 10 44 L 26 44 L 21 34 L 15 34 Z" fill="#ffefb9" />
      </g>

      {/* Triangular Scale Ruler */}
      <g transform="translate(90 280) rotate(-4)">
        <polygon points="0,14 160,0 160,14" fill="#fffbee" stroke="#322641" strokeWidth="1.5" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
          <line key={i} x1={15 + i * 14} y1={14 - (i * 1.2)} x2={15 + i * 14} y2={10 - (i * 1.2)} stroke="#c64364" strokeWidth="1" />
        ))}
      </g>

      <StarBurst x={60} y={40} size={20} color="#ffefb9" />
      <StarBurst x={570} y={110} size={16} color="#ffe0cc" />
    </g>
  );
}

function AffiliateScene({ id }: SceneProps) {
  return (
    <g>
      {/* Background comparison glow */}
      <circle cx="210" cy="180" r="130" fill={`url(#${id}-accent-glow)`} opacity="0.4" />
      <circle cx="430" cy="180" r="130" fill={`url(#${id}-accent-glow)`} opacity="0.4" />
      <ellipse cx="320" cy="305" rx="260" ry="24" fill="#322641" opacity="0.08" />

      {/* Left Product Pedestal: Artisanal Cast-Iron Dutch Oven */}
      <g transform="translate(100 120)" filter={`url(#${id}-card-shadow)`}>
        {/* Pedestal Base */}
        <ellipse cx="65" cy="150" rx="65" ry="18" fill="#fffbee" stroke="#ffe0cc" strokeWidth="2" />
        <ellipse cx="65" cy="146" rx="55" ry="12" fill="#e8ddfa" opacity="0.5" />

        {/* Dutch Oven Pot */}
        <ellipse cx="65" cy="85" rx="50" ry="16" fill="#322641" opacity="0.2" />
        <path d="M 20 65 C 20 115 110 115 110 65 Z" fill="#c64364" stroke="#a3314f" strokeWidth="2" />
        <ellipse cx="65" cy="65" rx="45" ry="14" fill="#dc4c70" />
        {/* Side handles */}
        <path d="M 15 65 C 5 65 5 78 17 80" fill="none" stroke="#a3314f" strokeWidth="4" strokeLinecap="round" />
        <path d="M 115 65 C 125 65 125 78 113 80" fill="none" stroke="#a3314f" strokeWidth="4" strokeLinecap="round" />
        {/* Domed Lid with Gold Knob */}
        <path d="M 22 63 C 25 35 105 35 108 63 Z" fill="#c64364" />
        <ellipse cx="65" cy="35" rx="12" ry="5" fill="#fedb8b" stroke="#f7b99c" strokeWidth="1.5" />

        {/* Product Score Pill */}
        <g transform="translate(30 118)">
          <rect width="70" height="20" rx="10" fill="#fffbee" stroke="#c64364" strokeWidth="1.5" />
          <StarBurst x={14} y={10} size={10} color="#fedb8b" />
          <rect x="26" y="7" width="34" height="6" rx="3" fill="#322641" />
        </g>
      </g>

      {/* Right Product Pedestal: Copper Pour-Over Kettle */}
      <g transform="translate(410 120)" filter={`url(#${id}-card-shadow)`}>
        {/* Pedestal Base */}
        <ellipse cx="65" cy="150" rx="65" ry="18" fill="#fffbee" stroke="#ffe0cc" strokeWidth="2" />
        <ellipse cx="65" cy="146" rx="55" ry="12" fill="#e8ddfa" opacity="0.5" />

        {/* Kettle Body */}
        <path d="M 32 50 L 22 100 L 108 100 L 98 50 Z" fill="#fedb8b" stroke="#f7b99c" strokeWidth="2" />
        <ellipse cx="65" cy="50" rx="33" ry="10" fill="#ffefb9" />
        {/* Gooseneck Spout */}
        <path d="M 24 90 C -5 85 -5 45 15 30" fill="none" stroke="#fedb8b" strokeWidth="5" strokeLinecap="round" />
        {/* Ergonomic handle */}
        <path d="M 102 55 C 125 55 125 95 106 95" fill="none" stroke="#322641" strokeWidth="5" strokeLinecap="round" />
        {/* Lid Knob */}
        <ellipse cx="65" cy="45" rx="8" ry="4" fill="#322641" />

        {/* Product Score Pill */}
        <g transform="translate(30 118)">
          <rect width="70" height="20" rx="10" fill="#fffbee" stroke="#fedb8b" strokeWidth="1.5" />
          <StarBurst x={14} y={10} size={10} color="#c64364" />
          <rect x="26" y="7" width="34" height="6" rx="3" fill="#322641" />
        </g>
      </g>

      {/* Center Transparent Comparison Matrix Card */}
      <g transform="translate(225 55)" filter={`url(#${id}-subtle-shadow)`}>
        <rect width="190" height="215" rx="14" fill="#fffbee" stroke="#e8ddfa" strokeWidth="2" />

        {/* Header Trust Shield */}
        <g transform="translate(70 12)">
          <rect width="50" height="22" rx="11" fill="#d7efbe" stroke="#5f8a43" strokeWidth="1" />
          <path d="M 16 11 L 18 13 L 23 8" stroke="#5f8a43" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <rect x="27" y="8" width="16" height="5" rx="2.5" fill="#322641" />
        </g>

        <rect x="24" y="44" width="142" height="8" rx="4" fill="#322641" />
        <line x1="20" y1="58" x2="170" y2="58" stroke="#322641" strokeWidth="1" opacity="0.2" />

        {/* Comparison Row 1 */}
        <g transform="translate(18 68)">
          <rect width="154" height="36" rx="8" fill="#e8ddfa" opacity="0.5" />
          <circle cx="20" cy="18" r="8" fill="#c64364" />
          <rect x="36" y="15" width="80" height="6" rx="3" fill="#322641" />
          <circle cx="138" cy="18" r="7" fill="#d7efbe" />
          <path d="M 135 18 L 137 20 L 141 16" stroke="#5f8a43" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </g>

        {/* Comparison Row 2 */}
        <g transform="translate(18 112)">
          <rect width="154" height="36" rx="8" fill="#ffe0cc" opacity="0.6" />
          <circle cx="20" cy="18" r="8" fill="#fedb8b" />
          <rect x="36" y="15" width="80" height="6" rx="3" fill="#322641" />
          <circle cx="138" cy="18" r="7" fill="#d7efbe" />
          <path d="M 135 18 L 137 20 L 141 16" stroke="#5f8a43" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </g>

        {/* Comparison Row 3 */}
        <g transform="translate(18 156)">
          <rect width="154" height="36" rx="8" fill="#fffbee" stroke="#e8ddfa" strokeWidth="1" />
          <circle cx="20" cy="18" r="8" fill="#7046b8" />
          <rect x="36" y="15" width="80" height="6" rx="3" fill="#322641" />
          <circle cx="138" cy="18" r="7" fill="#d7efbe" />
          <path d="M 135 18 L 137 20 L 141 16" stroke="#5f8a43" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </g>
      </g>

      <BotanicalSprig x={75} y={110} angle={-30} color="#d7efbe" />
      <BotanicalSprig x={565} y={110} angle={30} color="#d7efbe" />
      <StarBurst x={320} y={35} size={22} color="#ffefb9" />
    </g>
  );
}

function ContentScene({ id }: SceneProps) {
  return (
    <g>
      {/* Studio Spotlight Cone */}
      <path d="M 460 0 L 530 0 L 320 320 L 120 320 Z" fill={`url(#${id}-accent-glow)`} opacity="0.3" />
      <ellipse cx="320" cy="310" rx="260" ry="24" fill="#322641" opacity="0.1" />

      {/* Cinema Director Clapperboard */}
      <g transform="translate(90 65) rotate(-10)" filter={`url(#${id}-card-shadow)`}>
        {/* Main Slate Body */}
        <rect y="40" width="180" height="135" rx="8" fill="#322641" />

        {/* Clapperboard Striped Arm (Hinged at an angle) */}
        <g transform="translate(0 40) rotate(-18)">
          <rect width="180" height="32" rx="6" fill="#322641" />
          {/* Diagonal Chevrons */}
          {[0, 1, 2, 3, 4].map((i) => (
            <polygon key={i} points={`${20 + i * 35},0 ${38 + i * 35},0 ${18 + i * 35},32 ${0 + i * 35},32`} fill="#fffbee" />
          ))}
          {/* Hinge screw */}
          <circle cx="12" cy="16" r="5" fill="#c64364" />
        </g>

        {/* Lower stationary striped bar */}
        <rect y="40" width="180" height="24" rx="4" fill="#281e35" />
        {[0, 1, 2, 3, 4].map((i) => (
          <polygon key={i} points={`${18 + i * 35},40 ${36 + i * 35},40 ${18 + i * 35},64 ${0 + i * 35},64`} fill="#fffbee" opacity="0.9" />
        ))}

        {/* Production Data Fields on Slate */}
        <rect x="16" y="78" width="65" height="24" rx="4" fill="#7046b8" opacity="0.4" />
        <rect x="22" y="86" width="45" height="8" rx="3" fill="#fffbee" />

        <rect x="90" y="78" width="74" height="24" rx="4" fill="#7046b8" opacity="0.4" />
        <rect x="96" y="86" width="50" height="8" rx="3" fill="#ffefb9" />

        <line x1="16" y1="112" x2="164" y2="112" stroke="#fffbee" strokeWidth="1" opacity="0.3" />
        <rect x="16" y="122" width="148" height="6" rx="3" fill="#fffbee" opacity="0.4" />
        <rect x="16" y="136" width="105" height="6" rx="3" fill="#fffbee" opacity="0.25" />
      </g>

      {/* High-End Studio Camera on Fluid Mount */}
      <g transform="translate(385 60)" filter={`url(#${id}-card-shadow)`}>
        {/* Camera Body */}
        <rect x="40" y="30" width="115" height="95" rx="16" fill="#322641" />
        {/* Viewfinder block */}
        <rect x="65" y="12" width="45" height="20" rx="6" fill="#281e35" />
        {/* Top Handle */}
        <path d="M 48 18 H 125 V 30 H 48 Z" fill="#7046b8" />

        {/* Lens Barrel with optical rings */}
        <rect x="-10" y="48" width="52" height="60" rx="8" fill="#281e35" />
        <rect x="5" y="44" width="8" height="68" rx="4" fill="#fedb8b" />
        {/* Lens Front & Reflections */}
        <ellipse cx="-10" cy="78" rx="8" ry="30" fill="#7046b8" />
        <ellipse cx="-10" cy="78" rx="5" ry="22" fill="#c64364" />
        <ellipse cx="-12" cy="74" rx="2" ry="10" fill="#fffbee" opacity="0.8" />

        {/* Tally Light (Glowing Red) */}
        <circle cx="140" cy="45" r="5" fill="#dc4c70" />
        <circle cx="140" cy="45" r="9" fill="#dc4c70" opacity="0.4" />

        {/* Camera Screen Folded Out */}
        <rect x="145" y="40" width="38" height="65" rx="6" fill="#fffbee" stroke="#7046b8" strokeWidth="2" />
        <rect x="150" y="46" width="28" height="35" rx="4" fill={`url(#${id}-grad-violet-berry)`} />
        <circle cx="164" cy="63" r="6" fill="#ffefb9" />

        {/* Tripod Plate */}
        <polygon points="75,125 120,125 130,150 65,150" fill="#281e35" />
      </g>

      {/* Multi-Track Video & Audio Editing Timeline Strip at bottom */}
      <g transform="translate(90 230)" filter={`url(#${id}-subtle-shadow)`}>
        <rect width="460" height="68" rx="12" fill="#fffbee" stroke="#e8ddfa" strokeWidth="2" />

        {/* Track 1: Video thumbnails */}
        <rect x="16" y="12" width="110" height="20" rx="4" fill="#7046b8" />
        <rect x="132" y="12" width="140" height="20" rx="4" fill="#c64364" />
        <rect x="278" y="12" width="90" height="20" rx="4" fill="#322641" />
        <rect x="374" y="12" width="70" height="20" rx="4" fill="#7046b8" />

        {/* Track 2: Audio waveform bars */}
        <rect x="16" y="38" width="428" height="18" rx="4" fill="#e8ddfa" opacity="0.6" />
        {[5, 12, 8, 14, 16, 6, 12, 10, 15, 7, 13, 11, 16, 8, 14, 12, 6, 15, 10, 14, 8, 13, 16, 10].map((h, i) => (
          <rect key={i} x={24 + i * 17} y={47 - h / 2} width="4" height={h} rx="2" fill="#5f8a43" />
        ))}

        {/* Playhead scrub marker */}
        <line x1="210" y1="6" x2="210" y2="62" stroke="#c64364" strokeWidth="2" />
        <polygon points="204,6 216,6 210,14" fill="#c64364" />
      </g>

      {/* Circular "Usage Rights Approved" Seal */}
      <g transform="translate(305 145)" filter={`url(#${id}-subtle-shadow)`}>
        <circle cx="0" cy="0" r="26" fill="#d7efbe" stroke="#5f8a43" strokeWidth="2" />
        <circle cx="0" cy="0" r="21" fill="#fffbee" />
        <path d="M -7 0 L -2 5 L 9 -6" stroke="#5f8a43" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <text x="0" y="14" fontSize="6" fontFamily="Arial, sans-serif" fontWeight="bold" fill="#322641" textAnchor="middle" letterSpacing="1">
          CLEARED
        </text>
      </g>

      <StarBurst x={65} y={40} size={22} color="#ffefb9" />
      <StarBurst x={575} y={80} size={18} color="#ffe0cc" />
    </g>
  );
}

const scenes: Record<PlaybookGoal, (props: SceneProps) => React.ReactElement> = {
  downloads: DownloadsScene,
  social: SocialScene,
  software: SoftwareScene,
  community: CommunityScene,
  newsletter: NewsletterScene,
  marketplace_courses: MarketplaceCoursesScene,
  training: TrainingScene,
  services: ServicesScene,
  affiliate: AffiliateScene,
  content: ContentScene
};

export function ProductModelArtwork({ item }: { item: ProductUseCase }) {
  const rawId = useId();
  const id = `pma-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const SceneComponent = scenes[item.goal];

  return (
    <svg
      viewBox="0 0 640 360"
      className="offer-model-art"
      role="img"
      aria-label={`Original illustration for ${item.platformName} - ${item.title}`}
      data-art-model={item.goal}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Soft Tactile Grain Filter */}
        <filter id={`${id}-grain`} x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" result="noise" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.2  0 0 0 0 0.15  0 0 0 0 0.25  0 0 0 0.045 0" />
        </filter>

        {/* Deep Plum Card Shadow */}
        <filter id={`${id}-card-shadow`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#322641" floodOpacity="0.16" />
          <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor="#7046b8" floodOpacity="0.08" />
        </filter>

        {/* Subtle Floating Shadow */}
        <filter id={`${id}-subtle-shadow`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#322641" floodOpacity="0.12" />
        </filter>

        {/* Radial Ambient Glow */}
        <radialGradient id={`${id}-accent-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffefb9" stopOpacity="0.8" />
          <stop offset="60%" stopColor="#e8ddfa" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#e8ddfa" stopOpacity="0" />
        </radialGradient>

        {/* Linear Gradients with SocialDesk Palette */}
        <linearGradient id={`${id}-canvas-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fffbee" />
          <stop offset="60%" stopColor="#f8f1fc" />
          <stop offset="100%" stopColor="#e8ddfa" />
        </linearGradient>

        <linearGradient id={`${id}-grad-violet-berry`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7046b8" />
          <stop offset="100%" stopColor="#c64364" />
        </linearGradient>

        <linearGradient id={`${id}-grad-violet-cream`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#7046b8" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#fffbee" stopOpacity="0.05" />
        </linearGradient>

        <clipPath id={`${id}-canvas-clip`}>
          <rect width="640" height="360" rx="18" />
        </clipPath>
      </defs>

      {/* Main Canvas Canvas Frame with smooth clipping */}
      <g clipPath={`url(#${id}-canvas-clip)`}>
        {/* Atmospheric Gradient Background */}
        <rect width="640" height="360" fill={`url(#${id}-canvas-bg)`} />

        {/* Soft Background Tinted Ambient Rings */}
        <circle cx="580" cy="20" r="160" fill="#7046b8" opacity="0.05" />
        <circle cx="60" cy="340" r="140" fill="#c64364" opacity="0.04" />
        <circle cx="320" cy="180" r="220" fill="#d7efbe" opacity="0.08" />

        {/* Specific Model Illustration Scene */}
        <SceneComponent id={id} item={item} />

        {/* Restrained Tactile Grain Overlay */}
        <rect width="640" height="360" filter={`url(#${id}-grain)`} pointerEvents="none" />

        {/* Border Stroke */}
        <rect width="640" height="360" rx="18" fill="none" stroke="#e8ddfa" strokeWidth="2" />
      </g>
    </svg>
  );
}

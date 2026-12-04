import type { DemoProduct } from "@/lib/food-demo";

export function FoodArt({ kind = "loaf" }: { kind?: DemoProduct["art"] }) {
  return <svg viewBox="0 0 260 200" role="img" aria-label={`Original illustration of ${kind === "loaf" ? "artisan sourdough" : kind === "bun" ? "a cinnamon bun" : "chocolate cookies"}`}>
    <ellipse cx="130" cy="170" rx="91" ry="15" fill="#613620" opacity=".1" />
    <ellipse cx="130" cy="154" rx="108" ry="28" fill="#fff9ee" />
    {kind === "loaf" ? <g transform="rotate(-12 130 110)">
      <path d="M37 121C28 83 65 39 127 37c61-2 99 32 99 76 0 34-32 48-97 48-58 0-88-13-92-40Z" fill="#a95529" />
      <path d="M39 110c5-39 44-72 92-70 51 1 84 26 88 61-23 23-150 29-180 9Z" fill="#dd9c58" />
      <path d="M80 66c-12 20-12 38-3 54m39-69c-13 22-11 45-3 66m40-65c-12 19-9 40 1 59m28-46c-6 14-4 26 4 39" stroke="#fff0cb" strokeWidth="10" strokeLinecap="round" fill="none" />
      <path d="M67 129c34 15 92 14 129-2" stroke="#87401e" strokeWidth="3" fill="none" />
    </g> : kind === "bun" ? <g>
      <path d="M58 127c-12-52 21-92 72-93 54-1 88 42 77 91-8 39-132 42-149 2Z" fill="#b86632" />
      <ellipse cx="131" cy="94" rx="74" ry="62" fill="#eab472" />
      <path d="M90 119c-36-42-5-82 40-79 59 4 70 76 24 94-48 18-78-36-48-57 33-24 64 21 34 31-20 7-24-11-14-14" stroke="#9e4c28" strokeWidth="11" fill="none" strokeLinecap="round" />
      <path d="m88 66 8-7m61 55 10-5m-66 16 8 4m41-79 9 2" stroke="#fff4dd" strokeWidth="4" strokeLinecap="round" />
    </g> : <g>
      {[{ x: 91, y: 112 }, { x: 165, y: 108 }, { x: 128, y: 67 }].map(({ x, y }, i) => <g key={i}>
        <ellipse cx={x} cy={y + 6} rx="48" ry="40" fill="#9d512d" />
        <ellipse cx={x} cy={y} rx="48" ry="40" fill="#dca468" />
        {[[-19, -10], [10, -20], [23, 7], [-8, 17], [-29, 10], [2, -1]].map(([dx, dy], j) => <rect key={j} x={x + dx} y={y + dy} width="12" height="9" rx="3" transform={`rotate(${j * 33} ${x + dx} ${y + dy})`} fill="#573627" />)}
      </g>)}
    </g>}
  </svg>;
}

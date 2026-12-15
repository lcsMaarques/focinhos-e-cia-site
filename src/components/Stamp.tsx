// Selo da marca: focinho desenhado dentro de um carimbo circular com texto.
export function Stamp({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 400 400" role="img" aria-label="Selo Focinhos & Cia, São Mateus, Juiz de Fora">
      <defs>
        <path id="ring" d="M200,200 m-150,0 a150,150 0 1,1 300,0 a150,150 0 1,1 -300,0" />
      </defs>
      <circle cx="200" cy="200" r="188" fill="none" stroke="currentColor" strokeWidth="6" />
      <circle cx="200" cy="200" r="118" fill="none" stroke="currentColor" strokeWidth="3" />
      <text fontSize="27" fontWeight="700" letterSpacing="5" fill="currentColor">
        <textPath href="#ring" startOffset="0">FOCINHOS &amp; CIA · SÃO MATEUS · JUIZ DE FORA ·</textPath>
      </text>
      {/* focinho */}
      <path
        d="M200 138C142 138 112 158 112 190c0 32 40 46 66 60 12 6 18 16 22 16s10-10 22-16c26-14 66-28 66-60 0-32-30-52-88-52z"
        fill="var(--focinho)"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path d="M150 196c6-16 30-20 38-8 6 10-6 20-20 20-12 0-20-4-18-12z" fill="currentColor" />
      <path d="M250 196c-6-16-30-20-38-8-6 10 6 20 20 20 12 0 20-4 18-12z" fill="currentColor" />
      <path d="M200 214v50M168 290c12 14 26 14 32 0 6 14 20 14 32 0" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

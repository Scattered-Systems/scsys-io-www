/**
 * One project laid out on a drafting plane. The contour map, working
 * notes and sketch are editorial illustrations, not product interfaces.
 */
export function WorkspaceField() {
  return (
    <svg
      aria-hidden='true'
      viewBox='0 0 640 500'
      className='mx-auto w-full max-w-[34rem] md:max-w-none'
      strokeLinejoin='round'
      strokeLinecap='round'
    >
      <defs>
        <pattern
          id='hatching'
          width='5'
          height='5'
          patternUnits='userSpaceOnUse'
        >
          <path d='M0 0V5' stroke='var(--structural)' strokeWidth='1.5' />
        </pattern>
      </defs>

      {/* Registration marks and perpendicular guides between planes. */}
      <g fill='none' stroke='var(--structural)' strokeWidth='1' opacity='.62'>
        <path d='M30 296 358 115M17 245 345 426M284 428 614 246M287 112 613 292' />
        <path d='M36 101h14m-7 -7v14M585 101h14m-7 -7v14M36 399h14m-7 -7v14M585 399h14m-7 -7v14' />
        <path
          d='M320 26V134M47 209v54m546 -50v50M320 377v64'
          strokeDasharray='3 5'
        />
      </g>
      <g
        transform='matrix(.86 .475 -.86 .475 320 125)'
        stroke='var(--structural)'
      >
        <rect width='320' height='320' rx='4' fill='var(--card)' />
        <path d='M204 0V320M0 196H320' fill='none' strokeDasharray='4 4' />
        <path d='M0 16H320M16 0V320M304 0V320M0 304H320' opacity='.32' />
        <rect
          x='12'
          y='12'
          width='296'
          height='296'
          fill='url(#hatching)'
          opacity='.25'
          stroke='none'
        />
      </g>

      {/* The reference sheet sits above the other pieces. */}
      <g transform='matrix(.86 .475 -.86 .475 320 26)'>
        <MapSheet />
      </g>

      <g transform='matrix(.86 .475 -.86 .475 506 85)'>
        <rect
          x='4'
          y='4'
          width='104'
          height='188'
          rx='3'
          fill='var(--scsys-cool-grey)'
          stroke='var(--scsys-slate)'
        />
        <rect
          width='104'
          height='188'
          rx='3'
          fill='var(--scsys-warm-field)'
          stroke='var(--scsys-slate)'
        />
        <path
          d='M14 23H68M14 32H51'
          stroke='var(--scsys-graphite)'
          strokeWidth='5'
        />
        <path
          d='M14 54H90M14 62H88M14 70H90M14 78H63M14 98H90M14 106H82M14 114H87M14 122H73M14 130H90M14 138H49'
          stroke='var(--scsys-blue-steel)'
          strokeWidth='1.8'
        />
        <path
          d='M14 166H31'
          stroke='var(--scsys-matte-carmine)'
          strokeWidth='4'
        />
      </g>

      <g transform='matrix(.86 .475 -.86 .475 137 172)'>
        <rect
          x='5'
          y='5'
          width='196'
          height='108'
          rx='3'
          fill='var(--scsys-graphite)'
          stroke='var(--scsys-blue-steel)'
        />
        <rect
          width='196'
          height='108'
          rx='3'
          fill='var(--scsys-slate)'
          stroke='var(--scsys-graphite)'
        />
        <g fill='none' stroke='var(--scsys-soft-grey)'>
          <path d='M12 86 56 42 98 84M76 61 117 20 184 87H12M129 32 150 11 184 45' />
          <path
            d='M12 62H184M55 17V96M117 12V96M150 20V96'
            strokeDasharray='2 4'
            opacity='.65'
          />
          <circle cx='55' cy='41' r='15' />
        </g>
      </g>
      <g transform='matrix(.86 .475 -.86 .475 323 256)'>
        <rect
          x='10'
          y='10'
          width='104'
          height='108'
          rx='3'
          fill='var(--scsys-burgundy)'
        />
        <rect
          x='7'
          y='7'
          width='104'
          height='108'
          rx='3'
          fill='var(--scsys-soft-grey)'
          stroke='var(--scsys-burgundy)'
        />
        <rect
          x='4'
          y='4'
          width='104'
          height='108'
          rx='3'
          fill='var(--scsys-white)'
          stroke='var(--scsys-burgundy)'
        />
        <rect
          width='104'
          height='108'
          rx='3'
          fill='var(--scsys-matte-carmine)'
          stroke='var(--scsys-burgundy)'
        />
        <path d='M10 1V107' stroke='var(--scsys-burgundy)' strokeWidth='2' />
        <path
          d='M25 22H76M25 29H52'
          stroke='var(--scsys-warm-field)'
          strokeWidth='2'
        />
      </g>
    </svg>
  );
}

export function MapSheet() {
  return (
    <>
      <defs>
        <clipPath id='map-bounds'>
          <rect width='196' height='188' rx='3' />
        </clipPath>
        <path
          id='contour'
          d='M-38 -13C-34 -31 -12 -24 -5 -38S22 -53 22 -29S54 -1 41 21S1 25 -6 36S-44 29 -38 -13Z'
        />
      </defs>
      <rect
        x='7'
        y='7'
        width='196'
        height='188'
        rx='3'
        fill='var(--scsys-blue-steel)'
        stroke='var(--scsys-slate)'
      />
      <rect
        x='4'
        y='4'
        width='196'
        height='188'
        rx='3'
        fill='var(--scsys-soft-grey)'
        stroke='var(--scsys-slate)'
      />
      <rect
        width='196'
        height='188'
        rx='3'
        fill='var(--scsys-white)'
        stroke='var(--scsys-slate)'
      />
      <g
        clipPath='url(#map-bounds)'
        fill='none'
        stroke='var(--scsys-blue-steel)'
        strokeWidth='.85'
      >
        {['translate(44 31) rotate(-40)', 'translate(159 161) rotate(155)'].map(
          (position) => (
            <g key={position} transform={position}>
              {Array.from({ length: 16 }, (_, i) => (
                <use
                  key={i}
                  href='#contour'
                  transform={`scale(${0.15 + i * 0.13})`}
                  vectorEffect='non-scaling-stroke'
                />
              ))}
            </g>
          ),
        )}
        <path
          d='M0 151Q25 140 36 114T77 82T125 51T162 33L196 8'
          stroke='var(--scsys-matte-carmine)'
          strokeWidth='3'
        />
        <circle
          cx='77'
          cy='82'
          r='5'
          fill='var(--scsys-white)'
          stroke='var(--scsys-matte-carmine)'
          strokeWidth='3'
        />
      </g>
    </>
  );
}

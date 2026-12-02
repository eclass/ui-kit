export function PrevArrowLightBlue(): JSX.Element {
  return (
    <>
      <g filter="url(#a)">
        <path
          fill="#E0EEFA"
          d="M28 6C16.954 6 8 14.954 8 26s8.954 20 20 20 20-8.954 20-20S39.046 6 28 6Z"
        />
        <path fill="#0189FF" d="M29.926 20 24 26l5.926 6L32 29.9 28.148 26 32 22.1 29.926 20Z" />
      </g>
      <defs>
        <filter
          id="a"
          width={56}
          height={56}
          x={0}
          y={0}
          colorInterpolationFilters="sRGB"
          filterUnits="userSpaceOnUse"
        >
          <feFlood floodOpacity={0} result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            result="hardAlpha"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
          />
          <feOffset dy={2} />
          <feGaussianBlur stdDeviation={4} />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix values="0 0 0 0 0.360784 0 0 0 0 0.360784 0 0 0 0 0.360784 0 0 0 0.2 0" />
          <feBlend in2="BackgroundImageFix" result="effect1_dropShadow_7479_48268" />
          <feBlend in="SourceGraphic" in2="effect1_dropShadow_7479_48268" result="shape" />
        </filter>
      </defs>
    </>
  )
}

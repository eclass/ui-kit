export function NextArrowLightBlue(): JSX.Element {
  return (
    <>
      <g filter="url(#a)">
        <path
          fill="#E0EEFA"
          d="M28 46c11.046 0 20-8.954 20-20S39.046 6 28 6 8 14.954 8 26s8.954 20 20 20Z"
        />
        <path fill="#0189FF" d="M26.074 32 32 26l-5.926-6L24 22.1l3.852 3.9L24 29.9l2.074 2.1Z" />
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
          <feBlend in2="BackgroundImageFix" result="effect1_dropShadow_7479_48272" />
          <feBlend in="SourceGraphic" in2="effect1_dropShadow_7479_48272" result="shape" />
        </filter>
      </defs>
    </>
  )
}

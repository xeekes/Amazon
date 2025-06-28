import * as React from "react";
import type { SVGProps } from "react";
const SvgExit = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="none"
    viewBox="0 0 40 40"
    {...props}
  >
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M30.07 28.79v3.94c0 1.18-.95 2.13-2.13 2.13H10.62c-1.18 0-2.13-.95-2.13-2.13V7.27c0-1.18.95-2.13 2.13-2.13h17.33c1.18 0 2.13.95 2.13 2.13v3.94"
    />
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="m25.72 13.4 5.53 5.76c.35.37.35.95 0 1.31l-5.52 5.75"
    />
  </svg>
);
export default SvgExit;

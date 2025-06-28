import * as React from "react";
import type { SVGProps } from "react";
const SvgEyeOpen = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="currentColor"
    viewBox="0 0 40 40"
    {...props}
  >
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M5.06 20.54c3.22-4.83 8.7-8.02 14.94-8.02s11.72 3.19 14.94 8.02"
    />
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M20 28.78a7.29 7.29 0 1 0 0-14.58 7.29 7.29 0 0 0 0 14.58"
    />
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M31.3 26.44A17.84 17.84 0 0 1 20 30.46c-4.28 0-8.21-1.5-11.29-4.01M19.96 11.94v-2.4M30.48 15.67l2.01-2.02M9.46 15.67l-1.94-1.94"
    />
  </svg>
);
export default SvgEyeOpen;

import * as React from "react";
import type { SVGProps } from "react";
const SvgJumpRope = (props: SVGProps<SVGSVGElement>) => (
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
      d="M13.21 28.78v4.4c0 1-.81 1.81-1.81 1.81s-1.8-.81-1.8-1.81v-4.4M30.8 28.38v4.4c0 1-.81 1.81-1.8 1.81s-1.81-.81-1.81-1.81v-4.4M8.69 25.6h5.03M26.28 25.21l5.03-.01M11.2 22.42v-3.31c0-2.21-.19-4.48.46-6.63.85-2.81 2.81-5.19 5.46-6.46 1.56-.75 3.3-1.08 5.03-1 1.02.05 2.05.22 3.02.55 1 .34 2.17.83 2.46 1.96.25.97-.33 2-1.33 2.19-1.66.32-3.35.56-4.98 1-1.32.36-2.67 1.05-3.13 2.43-.19.58-.18 1.23.1 1.77.7 1.33 2.77 1.03 4.03 1.03 2.28.01 4.47.85 5.56 2.99.56 1.1.67 2.26.79 3.47"
    />
  </svg>
);
export default SvgJumpRope;

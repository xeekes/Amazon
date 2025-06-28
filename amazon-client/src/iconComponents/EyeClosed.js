import * as React from "react";
import type { SVGProps } from "react";
const SvgEyeClosed = (props: SVGProps<SVGSVGElement>) => (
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
      d="M5 18.7c3.23 4.85 8.74 8.05 15 8.05s11.77-3.2 15-8.05M20 27.35v4.8M30.57 23.6l3.39 3.4M9.45 23.6 6.06 27"
    />
  </svg>
);
export default SvgEyeClosed;

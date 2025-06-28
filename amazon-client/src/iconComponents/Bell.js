import * as React from "react";
import type { SVGProps } from "react";
const SvgBell = (props: SVGProps<SVGSVGElement>) => (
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
      d="M20 5c-4 0-5.99 1.91-7.18 4.09-1.37 2.53-2.02 5.35-2.23 8.18-.29 3.86-1.88 6.53-3.42 8.25-.86.96-.14 2.48 1.14 2.48h23.38c1.28 0 2-1.52 1.14-2.48-1.54-1.72-3.13-4.4-3.42-8.25-.21-2.83-.86-5.65-2.23-8.18C25.47 5.94 24 5 20 5M25 31c0 2.21-2.24 4-5 4s-5-1.79-5-4"
    />
  </svg>
);
export default SvgBell;

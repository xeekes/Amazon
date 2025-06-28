import * as React from "react";
import type { SVGProps } from "react";
const SvgVerified = (props: SVGProps<SVGSVGElement>) => (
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
      d="M32.27 11.48c1.68 2.42 2.66 5.35 2.66 8.52 0 8.25-6.69 14.94-14.94 14.94S5.05 28.25 5.05 20 11.74 5.06 19.99 5.06c2.25 0 4.38.5 6.29 1.39"
    />
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="m11.69 21.03 5.42 3.88c1.01.48 2.2.35 3.08-.32l12.09-13.1"
    />
  </svg>
);
export default SvgVerified;

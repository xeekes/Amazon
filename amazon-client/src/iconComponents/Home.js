import * as React from "react";
import type { SVGProps } from "react";
const SvgHome = (props: SVGProps<SVGSVGElement>) => (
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
      d="M16.92 32.99h-6.45c-.64 0-1.16-.32-1.16-.71V19.8M30.69 19.8v12.48c0 .39-.52.71-1.16.71h-6.45M35 17.61 20 8.42 5 17.61"
    />
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M23.08 24.46h-6.16v8.53"
    />
  </svg>
);
export default SvgHome;

import * as React from "react";
import type { SVGProps } from "react";
const SvgBed = (props: SVGProps<SVGSVGElement>) => (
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
      d="M6.94 15.64V9.99c0-.48.58-.86 1.29-.86h23.55c.71 0 1.29.39 1.29.86v5.65M32.76 18.57H7.23A2.33 2.33 0 0 0 4.9 20.9v3.63a2.33 2.33 0 0 0 2.33 2.33h25.53a2.33 2.33 0 0 0 2.33-2.33V20.9a2.33 2.33 0 0 0-2.33-2.33"
    />
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M11 15.64V13.9c0-.15.2-.27.44-.27h8.11c.24 0 .44.12.44.27v1.74"
    />
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M19.64 13.63h8.98c.21 0 .37.12.37.27v1.74M10.73 29.58l-1.44 1.1a.97.97 0 0 1-1.56-.77v-.33M29.27 29.58l1.44 1.1a.97.97 0 0 0 1.56-.77v-.33"
    />
  </svg>
);
export default SvgBed;

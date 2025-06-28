import * as React from "react";
import type { SVGProps } from "react";
const SvgUser = (props: SVGProps<SVGSVGElement>) => (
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
      d="M32.14 34.99c0-4.87-1.92-10.58-6.45-13.1-.92-.51-1.95-.89-3.09-1.11 0 0-2.32-.66-6.06 0-1.14.2-2.17.6-3.09 1.11C8.92 24.41 7 30.12 7 34.99"
    />
    <circle
      cx={19.77}
      cy={11.77}
      r={6.02}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
    />
  </svg>
);
export default SvgUser;

import * as React from "react";
import type { SVGProps } from "react";
const SvgDoubleLeft = (props: SVGProps<SVGSVGElement>) => (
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
      d="M32.93 4.44 19.64 18.3c-.85.88-.85 2.28 0 3.16l13.29 13.82"
    />
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M21 4.71 7.71 18.57c-.85.88-.85 2.28 0 3.16L21 35.55"
    />
  </svg>
);
export default SvgDoubleLeft;

import * as React from "react";
import type { SVGProps } from "react";
const SvgDoubleUp = (props: SVGProps<SVGSVGElement>) => (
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
      d="M35.56 32.93 21.7 19.64c-.88-.85-2.28-.85-3.16 0L4.72 32.93"
    />
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M35.29 21 21.43 7.71c-.88-.85-2.28-.85-3.16 0L4.45 21"
    />
  </svg>
);
export default SvgDoubleUp;

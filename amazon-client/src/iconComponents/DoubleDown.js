import * as React from "react";
import type { SVGProps } from "react";
const SvgDoubleDown = (props: SVGProps<SVGSVGElement>) => (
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
      d="M35.56 7.07 21.7 20.36c-.88.85-2.28.85-3.16 0L4.71 7.07"
    />
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M35.29 19 21.43 32.29c-.88.85-2.28.85-3.16 0L4.45 19"
    />
  </svg>
);
export default SvgDoubleDown;

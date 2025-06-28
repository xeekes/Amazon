import * as React from "react";
import type { SVGProps } from "react";
const SvgArrowsUpDown = (props: SVGProps<SVGSVGElement>) => (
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
      d="m28.52 27.3-7.66 7.35c-.49.47-1.26.47-1.75 0l-7.64-7.34M28.52 12.7l-7.66-7.35c-.49-.47-1.26-.47-1.75 0l-7.64 7.34"
    />
  </svg>
);
export default SvgArrowsUpDown;

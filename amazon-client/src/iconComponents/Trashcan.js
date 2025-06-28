import * as React from "react";
import type { SVGProps } from "react";
const SvgTrashcan = (props: SVGProps<SVGSVGElement>) => (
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
      strokeMiterlimit={10}
      strokeWidth={1.5}
      d="M31.7 12.3 29 33.6c-.2 1.5-1.5 2.6-3 2.6H14c-1.5 0-2.8-1.1-3-2.6L8.3 12.3M31.7 7.1H8.3M15.5 7.1v-.4c0-1.6 1.3-3 3-3h3.1c1.6 0 3 1.3 3 3v.4"
    />
  </svg>
);
export default SvgTrashcan;

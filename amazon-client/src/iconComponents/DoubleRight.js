import * as React from "react";
import type { SVGProps } from "react";
const SvgDoubleRight = (props: SVGProps<SVGSVGElement>) => (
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
      d="M7.07 4.44 20.36 18.3c.85.88.85 2.28 0 3.16L7.07 35.28"
    />
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="m19 4.71 13.29 13.86c.85.88.85 2.28 0 3.16L19 35.55"
    />
  </svg>
);
export default SvgDoubleRight;

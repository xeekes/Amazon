import * as React from "react";
import type { SVGProps } from "react";
const SvgComments = (props: SVGProps<SVGSVGElement>) => (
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
      d="M11.9 15.47h16.2M11.9 21.51h16.2M35 13.79c0-3.33-2.7-6.02-6.02-6.02H11.02A6.02 6.02 0 0 0 5 13.79v9.4c0 3.33 2.7 6.02 6.02 6.02h14.05c.99 0 1.96.2 2.87.6l5.37 2.33c.8.35 1.69-.24 1.69-1.11V19.69"
    />
  </svg>
);
export default SvgComments;

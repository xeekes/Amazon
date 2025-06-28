import * as React from "react";
import type { SVGProps } from "react";
const SvgWashingMachine = (props: SVGProps<SVGSVGElement>) => (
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
      d="M32.27 5.01H7.74a2.73 2.73 0 0 0-2.73 2.73v24.53A2.73 2.73 0 0 0 7.74 35h24.53A2.73 2.73 0 0 0 35 32.27V7.74a2.73 2.73 0 0 0-2.73-2.73M16.9 11.94h14.61"
    />
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M8.09 11.94h3.9c1.15 0 2.09-.93 2.09-2.09V8.13M20 31.72a8 8 0 1 0 0-16 8 8 0 0 0 0 16"
    />
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M24.66 23.72c0-2.57-2.09-4.66-4.66-4.66M15.34 23.72c0 2.57 2.09 4.66 4.66 4.66"
    />
  </svg>
);
export default SvgWashingMachine;

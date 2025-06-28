import * as React from "react";
import type { SVGProps } from "react";
const SvgComputer = (props: SVGProps<SVGSVGElement>) => (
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
      d="M20 23.1H9.06v-6.11M20 10.88h10.94v6.11"
    />
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M32.51 7.27H7.5a2.49 2.49 0 0 0-2.49 2.49v14.46a2.49 2.49 0 0 0 2.49 2.49h25.01A2.49 2.49 0 0 0 35 24.22V9.76a2.49 2.49 0 0 0-2.49-2.49M13.91 32.73h12.18M20 26.71v6.02"
    />
  </svg>
);
export default SvgComputer;

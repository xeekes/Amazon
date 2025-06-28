import * as React from "react";
import type { SVGProps } from "react";
const SvgFilterEmpty = (props: SVGProps<SVGSVGElement>) => (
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
      d="M22.98 22.86v6.8c0 .94-.48 1.81-1.28 2.31l-1.72 1.07c-1.81 1.13-4.16-.17-4.16-2.31v-8.48c0-1.5-1.22-2.72-2.72-2.72H9.89c-1.5 0-2.39-1.25-2.72-2.72L6 9.72C6 8.22 7.22 7 8.72 7h22.55c1.5 0 2.72 1.22 2.72 2.72l-1.17 7.09c-.27 1.57-1.22 2.72-2.72 2.72h-7.15"
    />
  </svg>
);
export default SvgFilterEmpty;

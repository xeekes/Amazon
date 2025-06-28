import * as React from "react";
import type { SVGProps } from "react";
const SvgLaptop = (props: SVGProps<SVGSVGElement>) => (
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
      d="M20 23.05h-8.11c-.63 0-1.15-.49-1.15-1.1v-3.83M20 13.19h8.11c.63 0 1.15.49 1.15 1.1v3.83"
    />
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M7.32 24.84V11.48c0-1.09.95-1.98 2.12-1.98h21.13c1.17 0 2.12.88 2.12 1.98v13.36M33.94 27.53H6.06c-.81 0-1.32.87-.92 1.57l.49.86c.19.33.54.53.92.53h26.89c.38 0 .73-.2.92-.53l.49-.86c.4-.7-.11-1.57-.92-1.57z"
    />
  </svg>
);
export default SvgLaptop;

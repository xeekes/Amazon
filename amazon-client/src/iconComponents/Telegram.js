import * as React from "react";
import type { SVGProps } from "react";
const SvgTelegram = (props: SVGProps<SVGSVGElement>) => (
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
      d="M15.77 24.18c0 .74.87 1.15 1.44.68l1.58-1.31a.87.87 0 0 1 1.05-.05l5.34 3.56c.53.35 1.25.04 1.35-.59l2.02-12.13c.17-1.02-.84-1.83-1.8-1.44l-14.78 6.05c-.77.32-.71 1.43.09 1.66l3.32.95c.25.07.51.03.73-.11l5.2-3.47"
    />
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M27.6 35H12.39c-4.09 0-7.4-3.31-7.4-7.4V12.39M12.4 5h15.21c4.09 0 7.4 3.31 7.4 7.4v15.21"
    />
  </svg>
);
export default SvgTelegram;

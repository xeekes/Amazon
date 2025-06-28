import * as React from "react";
import type { SVGProps } from "react";
const SvgInstagram = (props: SVGProps<SVGSVGElement>) => (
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
      d="M12.4 5h15.21c4.09 0 7.4 3.31 7.4 7.4v15.21M27.6 35H12.39c-4.09 0-7.4-3.31-7.4-7.4V12.39"
    />
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M20 26.92a6.92 6.92 0 1 0 0-13.84 6.92 6.92 0 0 0 0 13.84"
    />
    <path d="M30.67 11.29c-.14.57-.61 1.04-1.18 1.16-.63.14-1.21-.08-1.58-.5-.32-.37-.48-.88-.36-1.43.13-.58.59-1.05 1.17-1.19 1.2-.29 2.25.76 1.96 1.96z" />
  </svg>
);
export default SvgInstagram;

import * as React from "react";
import type { SVGProps } from "react";
const SvgEdit = (props: SVGProps<SVGSVGElement>) => (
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
      d="M27.6 35H12.39c-4.09 0-7.4-3.31-7.4-7.4V12.39M12.4 5h15.21c4.09 0 7.4 3.31 7.4 7.4v15.21"
    />
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="m22.9 20.91-7.57 7.58-3.81-3.82 7.57-7.57M10.27 29.73l5.06-1.24-3.82-3.82zM21.04 15.24l3.75 3.75M22.96 13.38l3.67 3.66M24.9 11.29l.66-.67c.47-.47 1.23-.47 1.7 0l2.11 2.12c.47.47.47 1.23 0 1.7l-.66.66"
    />
  </svg>
);
export default SvgEdit;

import * as React from "react";
import type { SVGProps } from "react";
const SvgSettings = (props: SVGProps<SVGSVGElement>) => (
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
      d="M26.13 7.01H13.86c-.84 0-1.62.45-2.04 1.18L5.69 18.81c-.42.73-.42 1.63 0 2.36l6.13 10.62c.42.73 1.2 1.18 2.04 1.18h12.27c.84 0 1.62-.45 2.04-1.18l6.13-10.62c.42-.73.42-1.63 0-2.36L28.17 8.19c-.42-.73-1.2-1.18-2.04-1.18"
    />
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M20 24.6a4.6 4.6 0 1 0 0-9.2 4.6 4.6 0 0 0 0 9.2"
    />
  </svg>
);
export default SvgSettings;

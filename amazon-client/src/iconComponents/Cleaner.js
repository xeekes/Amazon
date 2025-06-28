import * as React from "react";
import type { SVGProps } from "react";
const SvgCleaner = (props: SVGProps<SVGSVGElement>) => (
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
      d="m13.03 16.66-.62.62c-.44.44-.69 1.04-.7 1.67l-.09 10.92c0 .52-.03 1.32-.14 1.83-.35 1.64.62 3.34 2.03 3.34h12.97c1.41 0 2.38-1.7 2.03-3.34-.1-.48-.14-1.34-.14-1.83l-.09-11.9v-7.6a2.407 2.407 0 0 0-2.41-2.39h-3.24c-.64 0-1.25.25-1.7.71l-5.51 5.55-1.61-5.99c-.2-.67 0-1.39.51-1.86l1.03-.96a1.84 1.84 0 0 1 1.94-.35l2.17.9"
    />
  </svg>
);
export default SvgCleaner;

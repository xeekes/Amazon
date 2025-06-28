import * as React from "react";
import type { SVGProps } from "react";
const SvgX = (props: SVGProps<SVGSVGElement>) => (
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
      d="m14.62 26.15-7.73 8.83M33.11 5.02 25.6 13.6M9.22 5.02h3.28c.61 0 1.19.3 1.54.8l18.27 26.22c.87 1.24-.02 2.94-1.54 2.94h-3.32c-.61 0-1.19-.3-1.54-.8L7.69 7.96c-.86-1.24.03-2.94 1.54-2.94z"
    />
  </svg>
);
export default SvgX;

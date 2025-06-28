import * as React from "react";
import type { SVGProps } from "react";
const SvgSearch = (props: SVGProps<SVGSVGElement>) => (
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
      d="M23.31 23.51C21.51 25.87 17.36 27 15.5 27 9.7 27 5 22.3 5 16.5S9.7 6 15.5 6 26 10.7 26 16.5c0 1.14-.18 2.24-.52 3.27M35 34 23.31 23.51"
    />
  </svg>
);
export default SvgSearch;

import * as React from "react";
import type { SVGProps } from "react";
const SvgSofa = (props: SVGProps<SVGSVGElement>) => (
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
      d="M26.26 26.55v-7.59c0-.52.42-.94.94-.94h6.86c.52 0 .94.42.94.94v12.5c0 .52-.42.94-.94.94H5.93c-.52 0-.94-.42-.94-.94v-12.5c0-.52.42-.94.94-.94h6.86c.52 0 .94.42.94.94v7.59M8.92 15.17V9c0-.77.49-1.4 1.09-1.4H30c.6 0 1.09.62 1.09 1.4v6.17M16.91 20.56h6.18M16.91 24.9h6.18"
    />
  </svg>
);
export default SvgSofa;

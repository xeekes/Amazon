import * as React from "react";
import type { SVGProps } from "react";
const SvgPlus = (props: SVGProps<SVGSVGElement>) => (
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
      strokeWidth={props.strokeWidth? props.strokeWidth : 1.5}
      d="M20 4.94v12.49M35 19.94H22.51M5 19.94h12.49c1.39 0 2.51 1.12 2.51 2.51v12.49"
    />
  </svg>
);
export default SvgPlus;

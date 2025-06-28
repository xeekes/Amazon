import * as React from "react";
import type { SVGProps } from "react";
const SvgProducts = (props: SVGProps<SVGSVGElement>) => (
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
      d="M30.26 15.84h1.75c1.87 0 3.29 1.7 2.94 3.54l-2.6 9.88a2.99 2.99 0 0 1-2.94 2.45H10.59a2.99 2.99 0 0 1-2.94-2.45l-2.6-9.88a2.994 2.994 0 0 1 2.94-3.54H9.7M15 15.84h9.96"
    />
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M12.09 17.77c0-5.23 3.54-9.47 7.91-9.47s7.91 4.24 7.91 9.47"
    />
  </svg>
);
export default SvgProducts;

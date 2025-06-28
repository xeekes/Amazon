import * as React from "react";
import type { SVGProps } from "react";
const SvgOrders = (props: SVGProps<SVGSVGElement>) => (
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
      d="M32.65 5H7.35A2.35 2.35 0 0 0 5 7.35v25.3A2.35 2.35 0 0 0 7.35 35h25.3A2.35 2.35 0 0 0 35 32.65V7.35A2.35 2.35 0 0 0 32.65 5"
    />
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M23.94 7.87v7.87c0 .88-.94 1.43-1.71 1.01l-1.67-.92c-.35-.19-.77-.19-1.12 0l-1.67.92c-.77.42-1.71-.13-1.71-1.01V7.87M30.06 29.78h-7.92"
    />
  </svg>
);
export default SvgOrders;

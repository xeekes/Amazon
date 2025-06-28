import * as React from "react";
import type { SVGProps } from "react";
const SvgCard = (props: SVGProps<SVGSVGElement>) => (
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
      d="M5.01 17.97v-5.21c0-1.33 1.07-2.4 2.4-2.4h25.18c1.33 0 2.4 1.07 2.4 2.4v14.48c0 1.33-1.07 2.4-2.4 2.4H7.43c-1.34 0-2.42-1.08-2.42-2.42v-5.47M34.99 14.42H10.08M29.92 17.97H5.01"
    />
  </svg>
);
export default SvgCard;

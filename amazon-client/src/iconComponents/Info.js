import * as React from "react";
import type { SVGProps } from "react";
const SvgInfo = (props: SVGProps<SVGSVGElement>) => (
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
      d="M20 34.94c8.25 0 14.94-6.689 14.94-14.94S28.25 5.06 20 5.06C11.748 5.06 5.06 11.75 5.06 20S11.748 34.94 20 34.94"
    />
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="m23.63 25.42-1.01.76c-1.49 1.12-3.61.06-3.61-1.8v-5.73c0-.27-.31-.37-.51-.19-.74.65-.67.8-2.13 1.5"
    />
    <path d="M20.32 15.09c-.12.49-.53.89-1.02 1-.54.12-1.04-.07-1.36-.43-.28-.32-.41-.76-.31-1.23.11-.5.51-.91 1-1.03 1.03-.25 1.93.66 1.69 1.69" />
  </svg>
);
export default SvgInfo;

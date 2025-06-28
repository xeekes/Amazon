import * as React from "react";
import type { SVGProps } from "react";
const SvgFacebook = (props: SVGProps<SVGSVGElement>) => (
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
      d="M25.34 24.03v9.55c0 .78-.62 1.42-1.38 1.42h-1.79c-.76 0-1.38-.64-1.38-1.42v-8.52c0-.52-.41-.95-.92-.95h-1.7c-.76 0-1.38-.64-1.38-1.42v-1.54c0-.78.62-1.42 1.38-1.42h1.7c.51 0 .92-.42.92-.95v-.82c0-1.48-.17-2.97.45-4.36.52-1.17 1.47-2.08 2.6-2.61 1.38-.66 2.87-.67 4.36-.64.75.02 1.36.65 1.36 1.42v1.12c0 .71-.51 1.3-1.19 1.4-.11.02-.23.04-.34.05-.68.12-1.4.33-1.94.79-.69.59-.8 1.46-.83 2.33-.02.45.01.9.04 1.36.03.5.43.89.92.89h1.55c.85 0 1.5.78 1.37 1.65l-.5 3.21M17.22 34.98H12.4c-4.08 0-7.39-3.31-7.39-7.39v-15.2"
    />
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M12.4 5h15.2c4.08 0 7.39 3.31 7.39 7.39v15.2"
    />
  </svg>
);
export default SvgFacebook;

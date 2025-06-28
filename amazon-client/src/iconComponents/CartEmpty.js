import React from "react";

import type { SVGProps } from "react";
const SvgCartEmpty = (props: SVGProps<SVGSVGElement>) => (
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
      d="M5 7.18h3.8c3.35 0 2.39 4.71 1.91 6.74-.65 2.73-.45 5.64 2.8 6.43.65.16 1.32.21 1.98.21h11.54s.32 0 .8.06c3.39.41 3.13 4.85-.28 4.88H14.47M15.03 8.29h18.29c1.33 0 2.13 1.49 1.39 2.6l-4.65 6.97M16.26 32.82a2.23 2.23 0 1 0 0-4.46 2.23 2.23 0 0 0 0 4.46M27.41 32.82a2.23 2.23 0 1 0 0-4.46 2.23 2.23 0 0 0 0 4.46"
    />
  </svg>
);
export default SvgCartEmpty;

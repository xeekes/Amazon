import * as React from "react";
import type { SVGProps } from "react";
const SvgRuler = (props: SVGProps<SVGSVGElement>) => (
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
      d="M4.1 12.27V5.23M17.36 5.23h17.5c.57 0 1.04.46 1.04 1.04v4.96c0 .57-.46 1.04-1.04 1.04h-17.5M8.26 5.23h4.97c.57 0 1.04.47 1.04 1.04v27.46c0 .57-.47 1.04-1.04 1.04H8.26c-.57 0-1.04-.47-1.04-1.04V6.27c0-.57.47-1.04 1.04-1.04M18.69 7.85V5.23M21.17 9V5.23M23.66 7.85V5.23M26.14 9V5.23M28.63 7.85V5.23M31.12 9V5.23M33.6 7.85V5.23"
    />
  </svg>
);
export default SvgRuler;

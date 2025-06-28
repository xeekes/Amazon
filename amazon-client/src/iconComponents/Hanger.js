import * as React from "react";
import type { SVGProps } from "react";
const SvgHanger = (props: SVGProps<SVGSVGElement>) => (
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
      d="m15.67 20.72-9.59 5.42c-1.35.76-1.47 2.73-.16 3.55.33.21.72.33 1.16.33H32.9c.44 0 .83-.12 1.16-.33 1.31-.82 1.19-2.79-.16-3.55l-1.42-.8c-4.02-2.26-8.1-3.97-12.01-6.21-.66-.38-1.73-1.09-1.85-1.28-1.1-1.66 2.36-1.34 3.75-2.85 2.07-2.24-.19-4.94-2.07-5.01-1.78-.07-3.13 1.26-3.09 2.9"
    />
  </svg>
);
export default SvgHanger;

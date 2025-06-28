import * as React from "react";
import type { SVGProps } from "react";
const SvgStarHalf = (props: SVGProps<SVGSVGElement>) => (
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
      d="M12.83 34.01c-1.37.99-3.2-.34-2.68-1.95l2.21-6.82a2.32 2.32 0 0 0-.85-2.6l-5.8-4.21c-1.37-.99-.66-3.15 1.02-3.15h7.17c1.01 0 1.9-.65 2.21-1.61l2.21-6.82c.26-.8.96-1.2 1.66-1.2v21.93c0 .74-.35 1.44-.95 1.88l-6.21 4.55z"
    />
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="m19.09 29.43-6.26 4.58c-1.37.99-3.2-.34-2.68-1.95l2.21-6.82a2.32 2.32 0 0 0-.85-2.6l-5.8-4.21c-1.37-.99-.66-3.15 1.02-3.15h7.17c1.01 0 1.9-.65 2.21-1.61l2.21-6.82c.52-1.61 2.79-1.61 3.32 0l2.21 6.82a2.33 2.33 0 0 0 2.21 1.61h7.17c1.69 0 2.39 2.16 1.02 3.15l-5.8 4.21a2.32 2.32 0 0 0-.85 2.6l2.21 6.82c.52 1.61-1.32 2.94-2.68 1.95"
    />
  </svg>
);
export default SvgStarHalf;

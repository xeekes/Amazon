import * as React from "react";
import type { SVGProps } from "react";
const SvgHammer = (props: SVGProps<SVGSVGElement>) => (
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
      d="M15.44 17.05c-.24.1-.39.34-.39.59v1.84c0 .59-.73.88-1.13.43l-5-5.58c-.37-.42-.08-1.08.48-1.08h1.81c.14 0 .28-.05.39-.13l6.92-5.25c1.1-.83 2.38-1.4 3.74-1.64l.86-.16c.91-.16 1.65.72 1.32 1.58l-.09.24a5.3 5.3 0 0 0-.23 2.92l.77 3.71c.17.83-.21 1.67-.94 2.09l-1.71.99c-.3.17-.72.17-1.13.06-.59-.15-1.1-.5-1.5-.96l-2.37-2.71M22.76 20.54l7.8 12.29a2.399 2.399 0 0 0 4.43-1.28V29.1c0-.54-.18-1.07-.52-1.49l-7.65-9.39M8.98 33.95v-8.54M6.34 24.94h5.28"
    />
  </svg>
);
export default SvgHammer;

import type { Component, ComponentProps } from 'solid-js';

type IconProps = Omit<ComponentProps<'svg'>, 'viewBox' | 'xmlns'>;

const Chat: Component<IconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    xml:space="preserve"
    viewBox="0 0 20000 20000"
    style={{
      'shape-rendering': 'geometricPrecision',
      'text-rendering': 'geometricPrecision',
      'image-rendering': 'optimizeQuality',
      'fill-rule': 'evenodd',
      'clip-rule': 'evenodd',
    }}
    {...props}
  >
    <defs>
      <style type="text/css">
        {`
          .icon-str0 {
            stroke: #2B2A29;
            stroke-width: 1000;
            stroke-miterlimit: 22.9256;
            fill: none;
          }
        `}
      </style>
    </defs>
    <g id="Layer_1">
      <path
        class="fil0 icon-str0"
        d="M7015.43 614.87l6090.9 -44.76c8658.63,-131.17 7792.78,10609.47 499.53,10794.92l-8246.09 0 -4401.3 6473.81 2600.13 -15328.9c64.13,-623.68 262.27,-2080.61 3456.83,-1895.07z"
      />
    </g>
  </svg>
);
export default Chat;
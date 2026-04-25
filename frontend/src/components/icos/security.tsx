import type { Component, ComponentProps } from 'solid-js';

type IconProps = Omit<ComponentProps<'svg'>, 'viewBox' | 'xmlns'>;

const Security: Component<IconProps> = (props) => (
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
          .icon-str2 {
            stroke: #2B2A29;
            stroke-width: 1000;
            stroke-linejoin: round;
            stroke-miterlimit: 22.9256;
            fill: none;
          }
        `}
      </style>
    </defs>
    <g id="Layer_1">
      <path
        class="icon-str2"
        d="M2258.88 3103.89c2669.09,-660.61 5353.54,-1303.93 7637.19,-2398.17 2712.25,1243.5 5317.91,1598.79 7976.87,2398.17l0 8217.93c-725.92,4314.4 -5198.71,6009.14 -7814.75,7940.35 -4692.78,-3271.5 -6501.35,-3964.53 -7768.68,-7999l-30.63 -8159.28z"
      />
    </g>
  </svg>
);
export default Security
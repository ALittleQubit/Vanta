import type { Component, ComponentProps } from 'solid-js';

type IconProps = Omit<ComponentProps<'svg'>, 'viewBox' | 'xmlns'>;

 const Communities: Component<IconProps> = (props) => (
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
        class="icon-str0"
        d="M15177.46 20043.4c0,-3945.16 -3297.68,-7143.34 -7365.57,-7143.34 -4067.89,0 -7365.57,3198.18 -7365.57,7143.34"
      />
      <path
        class="icon-str0"
        d="M19476.53 19970.15c0,-3037.34 -2538.85,-5499.59 -5670.68,-5499.59 -482.78,0 -951.47,58.51 -1398.93,168.62"
      />
      <circle
        class="icon-str0"
        cx="7861.24"
        cy="9129.26"
        r="3750"
      />
      <circle
        class="icon-str0"
        cx="13895.5"
        cy="11456.18"
        r="2678.99"
      />
    </g>
  </svg>
);
export default Communities;
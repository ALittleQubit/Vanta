import type { Component, ComponentProps } from 'solid-js';

type CallsIconProps = Omit<ComponentProps<'svg'>, 'viewBox' | 'xmlns'>;
const Calls: Component<CallsIconProps> = (props) => (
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
          .str0 { stroke: #2B2A29; stroke-width: 1000; stroke-miterlimit: 22.9256 }
          .str2 { stroke: #2B2A29; stroke-width: 1000; stroke-linejoin: round; stroke-miterlimit: 22.9256 }
          .str1 { stroke: #2B2A29; stroke-width: 1000; stroke-linejoin: round; stroke-miterlimit: 7.14096 }
          .fil0 { fill: none }
        `}
      </style>
    </defs>
    <g id="Layer_1">
      <rect
        class="fil0 str2"
        x="467.75"
        y="4904.82"
        width="12651.31"
        height="10033.8"
      />
      <polygon
        class="fil0 str2"
        points="13119.06,6831.6 19299.31,4105.03 19366,15006.2 13119.06,12611.94"
      />
    </g>
  </svg>
);
export default Calls;
import type { Component, ComponentProps } from 'solid-js';

type IconProps = Omit<ComponentProps<'svg'>, 'viewBox' | 'xmlns'>;

const Feed: Component<IconProps> = (props) => (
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
          .icon-str1 {
            stroke: #2B2A29;
            stroke-width: 1000;
            stroke-linejoin: round;
            stroke-miterlimit: 7.14096;
            fill: none;
          }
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
      <rect
        class="icon-str1"
        x="1019.9"
        y="2007.6"
        width="17593.87"
        height="675.92"
      />
      <rect
        class="icon-str2"
        x="2088.51"
        y="11413.04"
        width="15434.5"
        height="6555.87"
      />
      <rect
        class="icon-str2"
        x="1019.9"
        y="5007.6"
        width="10093.89"
        height="675.92"
      />
      <rect
        class="icon-str2"
        x="1019.9"
        y="8007.6"
        width="13093.9"
        height="675.92"
      />
    </g>
  </svg>
);
export default Feed;
import type { Component, ComponentProps } from 'solid-js';

type IconProps = Omit<ComponentProps<'svg'>, 'viewBox' | 'xmlns'>;

const Search: Component<IconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    xml:space="preserve"
    viewBox="0 0 13774.82 14985.14"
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
            stroke-width: 899.34;
            stroke-miterlimit: 22.9256;
            fill: none;
          }
        `}
      </style>
    </defs>
    <g id="Layer_1">
      <ellipse
        class="fil0 icon-str0"
        cx="4496.71"
        cy="4496.71"
        rx="4047.04"
        ry="4047.03"
      />
      <rect
        class="fil0 icon-str0"
        transform="matrix(0.747757 -0.663972 0.663972 0.747757 7413.06 8265.32)"
        width="432.94"
        height="8137.68"
      />
    </g>
  </svg>
);
export default Search;
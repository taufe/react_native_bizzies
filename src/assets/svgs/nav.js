import React from "react";
import Svg, { Path, G, Defs, ClipPath, Rect } from "react-native-svg";
import { width } from "react-native-dimension";

const Nav = ({
  color = '#00ff00',
  height = 25,
  width = 21,
}) => {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 24 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Rect
        x={24}
        y={26}
        width={24}
        height={3}
        rx={1.5}
        transform="rotate(-180 24 26)"
        fill={color}
      />
      <Rect
        x={14}
        y={16}
        width={14}
        height={3}
        rx={1.5}
        transform="rotate(-180 14 16)"
        fill={color}
      />
      <Rect
        x={20}
        y={5}
        width={20}
        height={3}
        rx={1.5}
        transform="rotate(-180 20 5)"
        fill={color}
      />
    </Svg>
  );
};
export default Nav
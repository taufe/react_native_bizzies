import * as React from "react";
import {
    SafeAreaView, StyleSheet, Dimensions, View, Animated, Platform, Pressable,
} from "react-native";
import * as shape from "d3-shape";
import Svg, { Path } from "react-native-svg";

import StaticTabbar from "./staticTabbar";
import { appIcons, colors, HelpingMethods, routes } from "../../../services";
import { Store } from "../../../services/store";

const AnimatedSvg = Animated.createAnimatedComponent(Svg);
const { width } = Dimensions.get("window");
const height = 70;
const tabs = [
    {
        iconName: "search",
        icon: appIcons.home,
        route: routes.home,
    },
    {
        iconName: "heart",
        route: routes.videos,
        icon: appIcons.videos,
    },
    {
        iconName: "home",
        route: routes.shop,
        icon: appIcons.shop,
    },

];
const tabWidth = width / tabs.length;

const getPath = (): string => {
    const left = shape.line().x(d => d.x).y(d => d.y)([
        { x: 0, y: 0 },
        { x: width, y: 0 },
    ]);
    const tab = shape.line().x(d => d.x).y(d => d.y).curve(shape.curveBasis)([
        { x: width, y: 0 },
        { x: width, y: 0 },
        { x: width + 10, y: 10 },
        { x: width + 15, y: height / 1.7 },
        { x: width + tabWidth - 15, y: height / 1.7 },
        { x: width + tabWidth - 10, y: 10 },
        { x: width + tabWidth, y: 0 },
        { x: width + tabWidth, y: 0 },
    ]);
    const right = shape.line().x(d => d.x).y(d => d.y)([
        { x: width + tabWidth, y: 0 },
        { x: width * 2, y: 0 },
        { x: width * 2, y: height },
        { x: 0, y: height },
        { x: 0, y: 0 },
    ]);
    return `${left} ${tab} ${right}`;
};
const d = getPath();
interface TabbarProps {
    invertColors: boolean,
    currentRoute: string
}
// const allcolors = ["#7FFF00", "#ADFF2F", "#FF0000", "#00FF7F", "#00FF7F"];
export default class Tabbar extends React.PureComponent<TabbarProps> {
    constructor(props: StaticTabbarProps) {
        super(props);
        this.state = {
            defaultBackgroundColor: colors.appBgColor1,
            // defaultBackgroundColor: colors.error,
        };
    }

    componentDidUpdate = () => {
        const { invertColors, currentRoute } = this.props
        const tempBackgroundColor = !invertColors ? colors.appBgColor1 : colors.appBgColor6
        Platform.OS === 'ios' ?
            this.setState({ defaultBackgroundColor: tempBackgroundColor })
            :
            this.setState(
                { defaultBackgroundColor: null },
                () => {
                    this.setState({ defaultBackgroundColor: tempBackgroundColor })
                })

    }
    value = new Animated.Value(0);
    // handleClick = () => {
    //     const color = allcolors[Math.floor(Math.random() * allcolors.length)];
    //     this.setState({ defaultBackgroundColor: color })
    // }
    render() {
        // const reduxState = Store.getState()
        // const { currentRoute } = reduxState.app
        const { invertColors, currentRoute } = this.props
        const { value } = this;
        const { defaultBackgroundColor } = this.state
        const translateX = value.interpolate({
            inputRange: [0, width],
            outputRange: [-width, 0],
        });

        return (
            <>
                <View style={{ height: height, position: 'absolute', right: 0, left: 0, bottom: 0, }}>

                    {
                        defaultBackgroundColor ?
                            <SvgBottomTab
                                height={height}
                                translateX={translateX}
                                d={d}
                                backgroundColor={defaultBackgroundColor}
                            />
                            :
                            null

                    }
                    <View style={StyleSheet.absoluteFill}>
                        <StaticTabbar {...{ tabs, value, invertColors, currentRoute }} />
                    </View>
                </View>
            </>
        );
    }
}


const SvgBottomTab = ({ backgroundColor, height, translateX, d }) => {
    const is_light = backgroundColor === colors.appBgColor1
    const is_dark = backgroundColor === colors.appBgColor6
    const is_android = Platform.OS === 'android'
    const is_ios = Platform.OS === 'ios'
    return (
        <>

            <AnimatedSvg
                width={width * 2}
                {...{ height }}
                // height={50}
                style={{ transform: [{ translateX }] }}
            >
                <Path
                    fill={backgroundColor}
                    {...{ d }}
                />
            </AnimatedSvg>
        </>
    )
}
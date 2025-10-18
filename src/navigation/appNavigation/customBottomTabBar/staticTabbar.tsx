import * as React from "react";
import {
    View, StyleSheet, TouchableWithoutFeedback, Animated, Dimensions, Platform,
} from "react-native";
import { totalSize } from "react-native-dimension";
import Icon from 'react-native-vector-icons/Feather'
import { Icons } from "../../../components";
import { appStyles, colors, routes } from "../../../services";
import { navigate } from "../../rootNavigation";
const { width } = Dimensions.get("window");

interface Tab {
    name: string;
    icon;
    route: string
}

interface StaticTabbarProps {
    tabs: Tab[];
    value: Animated.Value;
    invertColors: boolean;
    currentRoute: string
}

export default class StaticTabbar extends React.PureComponent<StaticTabbarProps> {
    values: Animated.Value[] = [];

    constructor(props: StaticTabbarProps) {
        super(props);
        const { tabs } = this.props;
        this.state = {
            activeTabIndex: 0,
        };
        this.values = tabs.map((tab, index) => new Animated.Value(index === 0 ? 1 : 0));
    }

    componentDidUpdate = () => {
        const { onPress } = this;
        const { activeTabIndex } = this.state;
        const { tabs, value, invertColors, currentRoute } = this.props;
        if (currentRoute) {
            const tempRoute = (currentRoute === routes.homes || currentRoute === routes.storeDetail || currentRoute === routes.categoryDetail) ? routes.homeTab : currentRoute
            if (tabs[activeTabIndex].route != tempRoute) {
                const tempItem = tabs.find((item, index) => item.route === tempRoute)
                if (tempItem) {
                    const tempIndex = tabs.indexOf(tempItem)
                    if (tempIndex >= 0) {
                        onPress(tempIndex)
                    }
                }
            }
        }
    }
    onPress = (index: number) => {
        const { value, tabs, invertColors } = this.props;
        this.setState({ activeTabIndex: index })
        const tabWidth = width / tabs.length;
        Animated.sequence([
            Animated.parallel(
                this.values.map(v => Animated.timing(v, {
                    toValue: 0,
                    duration: 100,
                    useNativeDriver: false,
                })),
            ),
            Animated.parallel([
                Animated.spring(value, {
                    toValue: tabWidth * index,

                    useNativeDriver: false,
                }),
                Animated.spring(this.values[index], {
                    toValue: 1,
                    useNativeDriver: false,
                }),
            ]),
        ]).start();
    }

    render() {
        const { onPress } = this;
        const { activeTabIndex } = this.state;
        const { tabs, value, invertColors, currentRoute } = this.props;
        const defaultBackgroundColor = !invertColors ? colors.appBgColor1 : colors.primary
        const defaultTintColor = !invertColors ? colors.appTextColor3 : colors.textColor3

        return (
            <View style={styles.container}>
                {
                    tabs.map((tab, key) => {
                        const tabWidth = width / tabs.length;
                        const cursor = tabWidth * key;
                        const opacity = value.interpolate({
                            inputRange: [cursor - tabWidth, cursor, cursor + tabWidth],
                            outputRange: [1, 0, 1],
                            extrapolate: "clamp",
                        });
                        const translateY = this.values[key].interpolate({
                            inputRange: [0, 1],
                            outputRange: [64, 0],
                            extrapolate: "clamp",
                        });
                        const opacity1 = this.values[key].interpolate({
                            inputRange: [0, 1],
                            outputRange: [0, 1],
                            extrapolate: "clamp",
                        });
                        return (
                            <React.Fragment  {...{ key }}>
                                <TouchableWithoutFeedback
                                    onLayout={() => {
                                        // key === 2 && onPress(key)
                                    }}
                                    onPress={() => {
                                        //onPress(key)
                                        navigate(tab.route)
                                    }}>
                                    <Animated.View style={[styles.tab, { opacity }]}>
                                        {/* <Icon name={tab.name} color="black" size={25} /> */}
                                        <Icons.Custom
                                            icon={tab.icon}
                                            color={defaultTintColor}
                                            size={totalSize(2.5)}
                                        />
                                    </Animated.View>
                                </TouchableWithoutFeedback>
                                <Animated.View
                                    style={{
                                        position: "absolute",
                                        top: -30,
                                        left: tabWidth * key,
                                        width: tabWidth,
                                        height: 74,
                                        justifyContent: "center",
                                        alignItems: "center",
                                        opacity: opacity1,
                                        transform: [{ translateY }],
                                        // backgroundColor: 'red',
                                    }}
                                >

                                    <Icons.Button
                                        // disabled
                                        onPress={() => navigate(tab.route)}
                                        customIcon={tab.icon}
                                        isRound={true}
                                        iconSize={totalSize(2.5)}
                                        buttonSize={totalSize(5)}
                                        iconColor={colors.appBgColor1}
                                        // iconColor={invertColors ?? 'white'}
                                        buttonColor={defaultBackgroundColor}
                                        buttonStyle={[appStyles.shadowDark, { height: totalSize(5), width: totalSize(5), borderRadius: totalSize(2.5), shadowColor: invertColors ? colors.appBgColor6 : colors.appBgColor1 }]}
                                    />
                                </Animated.View>
                            </React.Fragment>
                        );
                    })
                }
            </View>
        );
    }
}

// export default function StaticTabbar({ tabs, value }) {
//     let values = []

//     React.useEffect(() => {
//         values = tabs.map((tab, index) => new Animated.Value(index === 0 ? 1 : 0));
//     }, [])

//     const onPress = (index: number) => {
//         // const { value, tabs } = this.props;
//         const tabWidth = width / tabs.length;
//         Animated.sequence([
//             Animated.parallel(
//                 values.map(v => Animated.timing(v, {
//                     toValue: 0,
//                     duration: 100,
//                     useNativeDriver: true,
//                 })),
//             ),
//             Animated.parallel([
//                 Animated.spring(value, {
//                     toValue: tabWidth * index,
//                     //duration: 150,
//                     useNativeDriver: true,
//                 }),
//                 Animated.spring(values[index], {
//                     toValue: 1,
//                     useNativeDriver: true,
//                 }),
//             ]),
//         ]).start();
//     }

//     return (
//         <View style={styles.container}>
//             {
//                 values.length ?
//                     tabs.map((tab, key) => {
//                         const tabWidth = width / tabs.length;
//                         const cursor = tabWidth * key;
//                         const opacity = value.interpolate({
//                             inputRange: [cursor - tabWidth, cursor, cursor + tabWidth],
//                             outputRange: [1, 0, 1],
//                             extrapolate: "clamp",
//                         });
//                         const translateY = values[key]?.interpolate({
//                             inputRange: [0, 1],
//                             outputRange: [64, 0],
//                             extrapolate: "clamp",
//                         });
//                         const opacity1 = values[key]?.interpolate({
//                             inputRange: [0, 1],
//                             outputRange: [0, 1],
//                             extrapolate: "clamp",
//                         });
//                         return (
//                             <React.Fragment  {...{ key }}>
//                                 <TouchableWithoutFeedback
//                                     onLayout={() => {
//                                         key === 2 && onPress(key)
//                                     }}
//                                     onPress={() => {
//                                         onPress(key)
//                                         navigate(tab.route)
//                                     }}>
//                                     <Animated.View style={[styles.tab, { opacity }]}>
//                                         {/* <Icon name={tab.name} color="black" size={25} /> */}
//                                         <Icons.Custom
//                                             icon={tab.icon}
//                                             color={colors.appTextColor3}
//                                             size={totalSize(2.5)}
//                                         />
//                                     </Animated.View>
//                                 </TouchableWithoutFeedback>
//                                 <Animated.View
//                                     style={{
//                                         position: "absolute",
//                                         top: -30,
//                                         left: tabWidth * key,
//                                         width: tabWidth,
//                                         height: 64,
//                                         justifyContent: "center",
//                                         alignItems: "center",
//                                         opacity: opacity1,
//                                         transform: [{ translateY }],
//                                         //backgroundColor: 'red',
//                                     }}
//                                 >
//                                     {/* <View style={styles.activeIcon}>
//                                         <Icon name={tab.name} color="black" size={25} />
//                                     </View> */}
//                                     <Icons.Button
//                                         customIcon={tab.icon}
//                                         isRound={true}
//                                         iconSize={totalSize(2.5)}
//                                         buttonSize={totalSize(5)}
//                                         iconColor={colors.appTextColor3}
//                                         buttonColor={colors.appBgColor1}
//                                     />
//                                 </Animated.View>
//                             </React.Fragment>
//                         );
//                     })
//                     :
//                     null
//             }
//         </View>
//     );
// }

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
    },
    tab: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        height: 64,
    },
    activeIcon: {
        backgroundColor: "white",
        width: 50,
        height: 50,
        borderRadius: 100,
        justifyContent: "center",
        alignItems: "center",
    },
});
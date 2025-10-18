import { View, Text, FlatList, useWindowDimensions, TouchableOpacity } from 'react-native'
import React, { useRef, useState } from 'react'
import { colors, routes } from '../../../services';
import { OnBoardingsData } from '../../../services/constants/dummyData';
import { Icons, Images, Spacers, Texts, Wrappers } from '../../../components';
import { height, totalSize } from 'react-native-dimension';
import styles from './styles';
import { SVG } from '../../../assets/svgs';
import RightArrow from '../../../assets/svgs/rightArrow.svg'


const OnBoardings = ({ navigation }) => {
    const { width } = useWindowDimensions();
    const ref = useRef();
    const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
    const dots = [1, 2, 3,];
    const [activeDotIndex, setActiveDotIndex] = useState(0);

    // console.log('activeDotIndex', activeDotIndex);
    const updateCurrentSlideIndex = e => {
        const contentOffsetX = e.nativeEvent.contentOffset.x;
        const currentIndex = Math.round(contentOffsetX / width);
        setCurrentSlideIndex(currentIndex);
    };

    const updateDotIndex = e => {
        const contentOffsetX = e.nativeEvent.contentOffset.x;
        const currentIndex = Math.round(contentOffsetX / width);
        setActiveDotIndex(currentIndex)
        setCurrentSlideIndex(currentIndex);
        // console.log(currentIndex)
    };

    const HandlePressContinue = (index) => {
        if (currentSlideIndex <= 1) {
            setCurrentSlideIndex(currentSlideIndex + 1);
            ref.current.scrollToIndex({ animated: true, index: currentSlideIndex + 1 });
            setActiveDotIndex(activeDotIndex + 1)

        } else {
            navigation.replace(routes.welcome);
        }
    };

    const renderOnBoardings = ({ item, index }) => {
        const lastIndex = item?.welcome?.length - 1;
        return (
            <Wrappers.Primary style={{ width: width }}>
                <Images.Primary resizeMode={'stretch'} style={styles.onBoardingImages} source={item?.image} />
                <Wrappers.Component>
                    <Wrappers.Primary style={styles.contentWrapper}>
                        <Texts.MediumTitle style={styles.welcomeText}>{item?.welcome?.slice(0, lastIndex)}<Texts.MediumTitle style={styles.lastIndex}>{item?.welcome.charAt(lastIndex)}
                        </Texts.MediumTitle></Texts.MediumTitle>
                        <Texts.Medium style={styles.title}>{item?.title}</Texts.Medium>
                        <Spacers.Base />
                        <Texts.Small style={styles.discription}>
                            {item?.discription}
                        </Texts.Small>
                        <Spacers.Base />
                    </Wrappers.Primary>
                </Wrappers.Component>
            </Wrappers.Primary>

        );
    };
    const Dot = ({ isActive, onPress }) => {
        return (
            <View style={{ width: height(2), height: height(2), borderRadius: height(1), backgroundColor: isActive ? colors.primary : colors.bgColor3 }} />

        );
    };
    return (
        <Wrappers.Main style={{ backgroundColor: colors.backgroundColor1 }}>
            <FlatList
                ref={ref}
                data={OnBoardingsData}
                keyExtractor={item => item.id}
                horizontal
                pagingEnabled
                contentContainerStyle={{ zIndex: 100 }}
                showsHorizontalScrollIndicator={false}
                renderItem={renderOnBoardings}
                onMomentumScrollBegin={updateCurrentSlideIndex}
                onMomentumScrollEnd={updateDotIndex}
                // scrollEnabled={false}
            />
            <Wrappers.Primary style={{ zIndex: -1 }}>

                <Wrappers.Primary style={styles.bgCircle}></Wrappers.Primary>
                <Wrappers.Primary style={styles.bgCircleHalf}></Wrappers.Primary>
            </Wrappers.Primary>
            <Wrappers.Row style={styles.dots}>
                {dots.map((dot, index) => (
                    <Dot
                        key={dot}
                        isActive={index === activeDotIndex}
                    />
                ))}
            </Wrappers.Row>
            <Wrappers.Row >
                <Texts.Small onPress={() => navigation.replace(routes.welcome)} style={styles.skipText}>Skip Now</Texts.Small>
                <TouchableOpacity activeOpacity={1} onPress={HandlePressContinue}>
                    <Wrappers.Primary style={styles.rowWrapper}>
                        <RightArrow height={height(3.2)} style={styles.arrow} />
                    </Wrappers.Primary>
                </TouchableOpacity>
            </Wrappers.Row>
        </Wrappers.Main>
    )
}

export default OnBoardings
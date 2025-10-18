import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { Popover, usePopover } from 'react-native-modal-popover';
import { colors } from '../../services';

export const Popovers = ({ closePopover, popoverVisible, popoverAnchorRect }) => {
    // const { openPopover, closePopover, popoverVisible, touchableRef, popoverAnchorRect, } = usePopover();

    return (
        <Popover
            contentStyle={styles.content}
            arrowStyle={styles.arrow}
            visible={popoverVisible}
            onClose={closePopover}
            fromRect={popoverAnchorRect}
            supportedOrientations={['portrait', 'landscape']}>
            <Text>Lorem ipsum!</Text>
        </Popover>
    )
}

export default Popovers

const styles = StyleSheet.create({
    content: {
        padding: 16,
        backgroundColor: colors.appBgColor1,
        borderRadius: 8,

    },
    arrow: {
        borderTopColor: colors.appBgColor1,
    },
})
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import SpotFlowColors from "./utils/SpotflowColors";

function PaymentOptionsTile (props) {
    return (
        <Pressable onPress={props.onPress} style={styles.container}>
            <View style={styles.iconContainer}>
                {props.icon}
            </View>
            <Text style={styles.text}>{props.text}</Text>
        </Pressable>
    );
};



const SpotFlowTextStyle = StyleSheet.create({
    body14SemiBold: {
        fontSize: 14,
        fontWeight: '600',
    },
});

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        paddingHorizontal: 16// adjust as needed
    },
    iconContainer: {
        marginRight: 16, // spacing between icon and text
    },
    text: {
        ...SpotFlowTextStyle.body14SemiBold,
        color: SpotFlowColors.tone80,
    },
});

export default PaymentOptionsTile;

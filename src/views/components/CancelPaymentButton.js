import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import SpotflowColors from "../utils/SpotflowColors";

export function CancelPaymentButton ({ alignment = 'center'})  {

    function handleCancel  ()  {
        console.log("Press");
    }

    return (
        <Pressable onPress={handleCancel} style={[styles.button, { justifyContent: alignment }]}>
            <View style={styles.container}>
                <Text style={styles.text}>x Cancel Payment</Text>
            </View>
        </Pressable>
    );
}


export function ChangePaymentButton ({ alignment = 'center'})  {

    function handleCancel  ()  {
        console.log("Press");
    }

    return (
        <Pressable onPress={handleCancel} style={[styles.button, { justifyContent: alignment }]}>
            <View style={styles.container}>
                <Text style={styles.text}>x Change Payment Method</Text>
            </View>
        </Pressable>
    );
}



const styles = StyleSheet.create({
    button: {
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 4,
        borderWidth: 1,
        borderColor: SpotflowColors.tone10,
        justifyContent: 'center',
    },
    container: {
        alignItems: 'center',
    },
    text: {
        color: SpotflowColors.tone70,
        fontWeight: '600',
        fontSize: 12,
    },
});

export default {CancelPaymentButton, ChangePaymentButton};

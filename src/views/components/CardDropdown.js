import React from 'react';
import {View, Text, Pressable, StyleSheet} from 'react-native';
import SpotFlowColors from "../utils/SpotflowColors";
import SpotFlowTextStyle from "../utils/SpotflowTextStyle";

const CardDropdownWidget = ({labelText, text, hintText, enabled, onPress}) => {
    return (
        <Pressable onPress={enabled ? onPress : null} activeOpacity={enabled ? 0.7 : 1}>
            <View style={styles.container}>
                <View style={styles.textContainer}>
                    <Text style={[SpotFlowTextStyle.body12Regular, {color: SpotFlowColors.tone40}]}>
                        {labelText}
                    </Text>
                    {text ? (
                        <Text style={styles.text}>{text}</Text>
                    ) : (
                        <Text style={styles.hintText}>{hintText}</Text>
                    )}
                </View>
                <Text style={[styles.icon, {color: enabled ? '#000' : '#aaa'}]}>⌄</Text>
            </View>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 6,
        borderWidth: 0.5,
        borderColor: SpotFlowColors.tone10,
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
    },
    text: {
        fontSize: 14,
        color: '#55515B',
        fontWeight: '400',
    },
    hintText: {
        fontSize: 14,
        color: SpotFlowColors.tone40,
        fontWeight: '400',
    },
    icon: {
        fontSize: 20, // Adjust this to match the arrow icon's size in Flutter
    },
});

export default CardDropdownWidget;

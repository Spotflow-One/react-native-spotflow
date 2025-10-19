import React from 'react';
import {View, Text, TextInput, StyleSheet} from 'react-native';
import SpotflowColors from "../utils/SpotflowColors";

const CardTextInput = ({
                           labelText,
                           hintText,
                           value,
                           onChanged,
                           textInputType,
                       }) => {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>{labelText}</Text>
            <TextInput
                style={styles.input}
                placeholder={hintText}
                onChangeText={onChanged}
                keyboardType={textInputType}
                value={value}
                placeholderTextColor={SpotflowColors.tone30}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 16,
        borderRadius: 6,
        borderWidth: 0.5,

        borderColor: SpotflowColors.tone10,  // Replace with SpotFlowColors.tone10
    },
    label: {
        marginVertical: 4.5,
        color: SpotflowColors.tone40,  // Replace with SpotFlowColors.tone40
        fontSize: 12,  // Replace with SpotFlowTextStyle.body12Regular style
    },
    input: {
        color: SpotflowColors.tone70,
        fontSize: 14,
        fontWeight: "400",
        padding: 0,
        borderWidth: 0,
    },
    hintTextStyle: {
        color: SpotflowColors.tone30,
        fontSize: 14,
        fontWeight: "400"
    }
});

export default CardTextInput;

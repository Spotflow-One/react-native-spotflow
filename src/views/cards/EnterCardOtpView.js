import {StyleSheet, Text, TextInput, View} from "react-native";
import PaymentCard from "../components/PaymentCard";
import React from "react";
import SpotflowColors from "../utils/SpotflowColors";

function EnterCardOtpView() {

    const ePaymentManger = {
        email: "test@sample.com"
    }

    return (
        <View style={styles.homeContainer}>
            <View style={styles.spacingHeight24}/>
            <PaymentCard paymentManager={ePaymentManger}/>
            <View style={styles.spacingHeight24}/>
            <Text style={styles.textStyle}>
                Kindly enter the OTP sent to 234249***3875
            </Text>
            <View style={styles.spacingHeight34}/>
            <View style={styles.horizontalPadding16}>
                <TextInput
                    style={styles.inputStyle}
                />
            </View>
            <View style={styles.spacingHeight34}/>



            <View style={styles.buttonContainer}>
                <Text style={styles.buttonTextStyle}>
                    Authorize
                </Text>
            </View>

            <View style={styles.cancelButtonContainer}>
                <Text style={styles.cancelButtonTextStyle}>
                    Cancel
                </Text>
            </View>

        </View>
    );
}


const styles = StyleSheet.create({
    homeContainer: {
        justifyContent: "flex-start",
        alignItems: "stretch",
        flex: 1,
        width: "100%"
    },
    flex1: {
        flex: 1
    },
    spacingHeight24: {
        height: 24
    },
    spacingHeight34: {
        height: 34
    },
    spacingWidth16: {
        width: 16
    },
    row: {
        flexDirection: "row",
    },
    horizontalPadding16: {
        paddingHorizontal: 16
    },
    textStyle: {
        fontSize: 16,
        fontWeight: "600",
        textAlign: "center",
        color: SpotflowColors.tone70,
    },
    inputStyle: {
        padding: 16,
        borderRadius: 6,
        borderWidth: 1,
        margin:16,
        borderColor: SpotflowColors.tone20,
    },

    buttonContainer: {
        paddingVertical: 16,
        backgroundColor: SpotflowColors.greenBase,
        borderRadius: 4,
        marginVertical: 16,
        marginHorizontal: 64,
        justifyContent: "center",
        alignItems: "center"
    },
    buttonTextStyle: {
        fontSize: 14,
        fontWeight: "600",
        color: SpotflowColors.kcBaseWhite,
    },
    cancelButtonContainer: {
        paddingVertical: 16,
        borderRadius: 4,
        marginVertical: 16,
        marginHorizontal: 64,
        justifyContent: "center",
        alignItems: "center"
    },
    cancelButtonTextStyle: {
        fontSize: 14,
        fontWeight: "600",
        color: SpotflowColors.tone80,
    }
})

export default EnterCardOtpView
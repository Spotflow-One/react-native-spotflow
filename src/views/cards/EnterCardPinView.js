import {StyleSheet, Text, TextInput, View} from "react-native";
import PaymentCard from "../components/PaymentCard";
import React from "react";
import SpotflowColors from "../utils/SpotflowColors";
import OTPTextView from "react-native-otp-textinput";

function EnterCardPinView() {

    const ePaymentManger = {
        email: "test@sample.com"
    }

    return (
        <View style={styles.homeContainer}>
            <View style={styles.spacingHeight24}/>
            <PaymentCard paymentManager={ePaymentManger}/>
            <View style={styles.spacingHeight24}/>
            <Text style={styles.textStyle}>
                Please enter your 4-digit card pin to authorize this payment
            </Text>
            <View style={styles.spacingHeight34}/>
            <OTPTextView
                containerStyle={styles.textInputContainer}
                textInputStyle={styles.roundedTextInput}
                tintColor="#000"
            />
            <View style={styles.spacingHeight88}/>

            <View style={styles.centerAlign}>
                <Text style={styles.infoTextStyle}>
                    A token should be sent to you
                    within 6 minutes
                </Text>
            </View>

            <View style={styles.flex1}/>


            <View style={styles.cancelButtonContainer}>
                <Text style={styles.cancelButtonTextStyle}>
                    Cancel
                </Text>
            </View>

            <View style={styles.spacingHeight34}/>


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
    spacingHeight88: {
        height: 88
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
        fontSize: 14,
        fontWeight: "600",
        textAlign: "center",
        paddingHorizontal: 32,
        color: SpotflowColors.tone70,
    },
    infoTextStyle: {
        fontSize: 14,
        fontWeight: "400",
        color: SpotflowColors.tone60,
    },
    inputStyle: {
        padding: 16,
        borderRadius: 6,
        borderWidth: 1,
        margin: 16,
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
        textAlign: "center"
    },
    centerAlign: {
        justifyContent: "center",
        alignItems: "center"
    },
    textInputContainer: {
        marginBottom: 20,
        justifyContent: "center",
        alignItems: "center"
    },
    roundedTextInput: {
        borderRadius: 4,
        borderWidth: 0.5,
        borderBottomWidth: 0.5,
    },
})

export default EnterCardPinView
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import React from "react";
import PaymentCard from "../components/PaymentCard";
import SpotflowColors from "../utils/SpotflowColors";
import CardTextInput from "../components/CardTextInput";
import {CancelPaymentButton, ChangePaymentButton} from "../components/CancelPaymentButton";


function EnterCardDetails() {
    const ePaymentManger = {
        email: "test@sample.com"
    }

    function onSubmit() {
        console.log("pressed");
    }

    return (
        <View style={styles.homeContainer}>
            <View style={styles.spacingHeight24}/>
            <PaymentCard paymentManager={ePaymentManger}/>
            <View style={styles.spacingHeight24}/>
            <Text style={styles.textStyle}>
                Enter your card details to pay
            </Text>
            <View style={styles.spacingHeight34}/>
            <View style={styles.horizontalPadding16}>
                <CardTextInput hintText={'0000 0000 0000 0000'} labelText={'CARD NUMBER'}/>
            </View>
            <View style={styles.spacingHeight34}/>
            <View style={[styles.horizontalPadding16, styles.row]}>
                <View style={styles.flex1}>
                    <CardTextInput hintText={'MM/YY'} labelText={'CARD EXPIRY'}/>
                </View>
                <View style={styles.spacingWidth16}/>
                <View style={styles.flex1}>
                    <CardTextInput hintText={'123'} labelText={'CVV'}/>
                </View>

            </View>


            <TouchableOpacity onPress={onSubmit}>
                <View style={styles.buttonContainer}>
                    <Text style={styles.buttonTextStyle}>
                        Pay NGN 22,235.55
                    </Text>
                </View>
            </TouchableOpacity>


            <View style={[styles.horizontalPadding16, styles.row]}>
                <View style={styles.flex1}>
                    <ChangePaymentButton/>
                </View>
                <View style={styles.spacingWidth16}/>
                <View style={styles.flex1}>
                    <CancelPaymentButton/>
                </View>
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

    buttonContainer: {
        paddingVertical: 16,
        backgroundColor: SpotflowColors.primaryBase,
        borderRadius: 4,
        margin: 16,
        justifyContent: "center",
        alignItems: "center"
    },
    buttonTextStyle: {
        fontSize: 14,
        fontWeight: "600",
        color: SpotflowColors.kcBaseWhite,
    }
})

export default EnterCardDetails
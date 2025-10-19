import {View, Text, StyleSheet, SafeAreaView} from 'react-native';
import PaymentCard from "./components/PaymentCard";
import React from "react";
import SpotflowTextStyle from "./utils/SpotflowTextStyle";
import SpotFlowColors from "./utils/SpotflowColors";
import {ChangePaymentButton, CancelPaymentButton} from "./components/CancelPaymentButton";
import PaymentOptionsList from "./PaymentOptionsList";
import {PaymentOptionsEnum} from "./PaymentOptionsEnum";

function HomeView(props) {
    const ePaymentManger = {
        email: "test@sample.com"
    }
    const toFormattedAmount = "$10.11"
    return (
        <SafeAreaView style={styles.homeContainer}>
            <View style={styles.spacerHeight48}/>
            <PaymentCard paymentManager={ePaymentManger}/>
            <View style={styles.spacerHeight27}/>
            <Text style={[styles.textBody12, styles.tone40Text, styles.leftPadding21]}>
                Uses one of the payment methods below to pay {toFormattedAmount} to Spotflow
            </Text>
            <View style={styles.spacerHeight27}/>
            <Text style={[styles.textBody16, styles.tone60Text, styles.leftPadding36]}>
                Payment Options
            </Text>
            <View style={styles.spacerHeight10}/>
            <View style={styles.divider}/>
            <View style={styles.spacerHeight27}/>
            <PaymentOptionsList paymentMethods={[PaymentOptionsEnum.CARD, PaymentOptionsEnum.TRANSFER]}/>
            <View style={styles.spacerHeight27}/>

            <View style={styles.centerHorizontally}>
                <CancelPaymentButton/>
            </View>


        </SafeAreaView>

    );

}


const styles = StyleSheet.create({
    spacerHeight27: {
        height: 27
    },
    spacerHeight48: {
        height: 108
    },
    spacerHeight10: {
        height: 10
    },
    spacerVertical: {
        flex: 1
    },
    homeContainer: {
        // justifyContent: "flex-start",
        alignItems: "stretch",
        flex: 1,
        width: "100%"
    },
    textBody12: SpotflowTextStyle.body12Regular,
    textBody16: SpotflowTextStyle.body16SemiBold,
    tone40Text: {
        color: SpotFlowColors.tone40
    },
    tone60Text: {
        color: SpotFlowColors.tone60,
    },
    textCenterAlign: {
        textAlign: "center"
    },
    centerHorizontally: {
        alignItems: "center"
    },
    leftPadding36: {
        paddingLeft: 36
    },
    leftPadding21: {
        paddingLeft: 21
    },
    divider: {
        height: 0.5,
        backgroundColor: SpotFlowColors.tone10,
        marginHorizontal: 16
    },
})

export default HomeView
import {SafeAreaView, StyleSheet, Text, TouchableOpacity, View} from "react-native";
import PaymentCard from "../components/PaymentCard";
import React from "react";
import SpotflowColors from "../utils/SpotflowColors";
import CardTextInput from "../components/CardTextInput";
import CardDropdown from "../components/CardDropdown";
import {CancelPaymentButton, ChangePaymentButton} from "../components/CancelPaymentButton";

function EnterCardBillingAddressView() {
    const ePaymentManger = {
        email: "test@sample.com"
    }
    return (

        <SafeAreaView style={styles.homeContainer}>
            <View style={styles.spacingHeight24}/>
            <PaymentCard paymentManager={ePaymentManger}/>
            <View style={styles.spacingHeight24}/>
            <Text style={styles.textStyle}>
                Fill in Your Billing Address
            </Text>
            <View style={styles.spacingHeight24}/>

            <View style={styles.horizontalPadding16}>
                <CardTextInput hintText={'Osapa London'} labelText={'Address'}/>
            </View>

            <View style={styles.rowContainer}>
                <View style={styles.flex1}>
                    <CardDropdown labelText={"Country"} hintText={"Enter country"} enabled={false}/>
                </View>
                <View style={styles.spacingWidth16}/>
                <View style={styles.flex1}>
                    <CardDropdown labelText={"State"} hintText={"Enter state"} enabled={false}/>
                </View>
            </View>
            <View style={styles.rowContainer}>
                <View style={styles.flex1}>
                    <CardDropdown labelText={"City"} hintText={"Enter city"} enabled={false}/>
                </View>
                <View style={styles.spacingWidth16}/>
                <View style={styles.flex1}>
                    <CardTextInput hintText={'000 000'} labelText={'Zip code'}/>
                </View>
            </View>
            <View style={styles.spacingWidth16}/>

            <TouchableOpacity>
                <View style={styles.buttonContainer}>
                    <Text style={styles.buttonTextStyle}>
                        Submit
                    </Text>
                </View>
            </TouchableOpacity>


            <View style={styles.spacingHeight24}/>
            <View style={styles.spacingHeight24}/>

            <View style={[styles.horizontalPadding16, styles.rowContainer]}>
                <View style={styles.flex1}>
                    <ChangePaymentButton/>
                </View>
                <View style={styles.spacingWidth16}/>
                <View style={styles.flex1}>
                    <CancelPaymentButton/>
                </View>
            </View>
        </SafeAreaView>

    );
}

const styles = StyleSheet.create({
    spacingHeight24: {
        height: 24
    },
    homeContainer: {
        flex: 1,
        alignItems: "stretch",
        width: '100%',
    },
    flex1: {
        flex: 1
    },
    spacingWidth16: {
        width: 16,
    },
    textStyle: {
        fontSize: 16,
        fontWeight: "600",
        color: SpotflowColors.tone70,
        textAlign: 'center'
    },
    horizontalPadding16: {
        paddingHorizontal: 16,
    },
    rowContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 8,
        justifyContent: 'center'
    },
    spacingHeight16: {
        height: 16,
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
});
export default EnterCardBillingAddressView
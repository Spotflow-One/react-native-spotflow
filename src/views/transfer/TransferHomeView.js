import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Clipboard, ScrollView, Image} from 'react-native';
import PaymentCard from "../components/PaymentCard";
import {CancelPaymentButton, ChangePaymentButton} from "../components/CancelPaymentButton";
import PciDssIcon from "../components/PciDssIcon";
import SpotFlowColors from "../utils/SpotflowColors";

// import SpotFlowColors from "../utils/SpotflowColors";

function TransferHomeView({paymentResponseBody}) {

    const ePaymentManger = {
        email: "test@sample.com"
    }

    const _remainingTime = "10:00"

    const formattedAmount = 'NGN 500,000.00'
    return (
        <ScrollView style={styles.container}>

            <PaymentCard paymentManager={ePaymentManger}/>

            <View style={styles.spacer}/>

            <View style={styles.centeredText}>
                <Text style={styles.headerText}>
                    Transfer NGN 22,44.86 to the details below
                </Text>
            </View>

            <View style={styles.spacer}/>

            <View style={styles.box}>
                <View style={styles.row}>
                    <View>
                        <Text style={styles.subHeader}>BANK NAME</Text>
                        <Text
                            style={styles.mainText}>{paymentResponseBody?.bankDetails?.name || "Paystack Titan"}</Text>
                    </View>
                </View>

                <View style={styles.rowSpacer}/>

                <View style={styles.row}>
                    <View>
                        <Text style={styles.subHeader}>ACCOUNT NUMBER</Text>
                        <Text
                            style={styles.mainText}>{paymentResponseBody?.bankDetails?.accountNumber || "1100359465"}</Text>
                    </View>
                    <TouchableOpacity
                        onPress={() => copyToClipboard(paymentResponseBody?.bankDetails?.accountNumber || "")}>
                        <Image source={require('../../assets/images/copyIcon.png')}/>
                    </TouchableOpacity>
                </View>

                <View style={styles.rowSpacer}/>

                <View style={styles.row}>
                    <View>
                        <Text style={styles.subHeader}>AMOUNT</Text>
                        <Text style={styles.mainText}>{formattedAmount}</Text>
                    </View>
                    <TouchableOpacity>
                        <Image source={require('../../assets/images/copyIcon.png')}/>
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.largeSpacer}/>

            <View>
                <View>
                    <Image source={require('../../assets/images/pay-with-transfer-icon.png')}
                           style={styles.circularIcon}/>
                </View>

                <View style={styles.spacer}/>

                <View style={styles.centeredText}>
                    <Text style={styles.expireText}>Expires in <Text
                        style={styles.expireTime}>{_remainingTime}</Text></Text>
                </View>
            </View>


            <View style={styles.spacer}/>

            <View style={styles.horizontalPadding16}>
                <TouchableOpacity
                    style={styles.sendButton}
                >
                    <Text style={styles.sendButtonText}>I've sent the money</Text>
                </TouchableOpacity>
            </View>


            <View style={styles.largeSpacer}/>

            <View style={[styles.horizontalPadding16, styles.row]}>
                <View style={styles.flex1}>
                    <ChangePaymentButton/>
                </View>
                <View style={styles.spacingWidth16}/>
                <View style={styles.flex1}>
                    <CancelPaymentButton/>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 0,
        width: '100%',
        flex: 1
    },
    spacer: {
        height: 20,
    },
    largeSpacer: {
        height: 32,
    },
    rowSpacer: {
        height: 16,
    },
    columnSpacer: {
        width: 18,
    },
    centeredText: {
        alignItems: 'center',
    },
    headerText: {
        fontSize: 16,
        fontWeight: '600',
        color: SpotFlowColors.tone70,
    },
    subHeader: {
        fontSize: 10,
        color: SpotFlowColors.tone60,
    },
    mainText: {
        fontSize: 14,
        color: SpotFlowColors.tone80,
    },
    expireText: {
        fontSize: 14,
        color: SpotFlowColors.tone30,
    },
    expireTime: {
        color: SpotFlowColors.greenBase,
    },
    box: {
        padding: 20,
        backgroundColor: '#F4F4FF',
        borderRadius: 6,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
    },

    circularIcon: {
        tintColor: SpotFlowColors.greenBase,
    },
    icon: {
        tintColor: SpotFlowColors.primary50,
    },
    sendButton: {
        paddingVertical: 16,
        borderRadius: 8,
        borderColor: '#C0B5CF',
        borderWidth: 1,
        alignItems: 'center',
    },
    sendButtonText: {
        fontSize: 14,
        fontWeight: '600',
        color: SpotFlowColors.tone70,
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
    horizontalPadding16: {
        paddingHorizontal: 16
    },
});

export default TransferHomeView;

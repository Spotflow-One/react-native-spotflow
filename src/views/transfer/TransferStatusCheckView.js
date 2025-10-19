import {View} from "react-native";


import React, {useState} from 'react';
import {Text, StyleSheet, TouchableOpacity} from 'react-native';
import PaymentOptionsTile from "../PaymentOptionsTile";
import PaymentCard from "../components/PaymentCard";
import AppBar from "../components/AppBar";
import {getPaymentOptionsEnumIcon, PaymentOptionsEnum} from "../PaymentOptionsEnum";
import SpotFlowColors from "../utils/SpotflowColors";
import SpotFlowTextStyle from "../utils/SpotflowTextStyle";
import IndeterminateProgressView from "../components/IndeterminateProgressView";
import {CancelPaymentButton, ChangePaymentButton} from "../components/CancelPaymentButton";

function TransferStatusCheckView() {
    const [remainingTime, setRemainingTime] = useState(5); // Example remaining time

    const ePaymentManger = {
        email: "test@sample.com"
    }

    return (
        <View style={styles.container}>
            <AppBar/>
            <View style={styles.spacerSmall}/>
            <PaymentOptionsTile
                icon={getPaymentOptionsEnumIcon(PaymentOptionsEnum.TRANSFER)}
                text="Pay with transfer"
            />

            <PaymentCard paymentManager={ePaymentManger}/>

            <View style={styles.spacerLarge}/>

            <Text style={styles.infoText}>
                We’re waiting to confirm your transfer. This can take a few minutes.
            </Text>
            <View style={styles.spacerMedium}/>
            <View style={styles.progressBarRow}>
                <View>
                    <Text style={styles.statusText}>
                        Sent
                    </Text>
                </View>
                <View style={styles.spacingWidth18}/>
                <IndeterminateProgressView/>
                <View style={styles.spacingWidth18}/>
                <View>
                    <Text style={styles.statusText}>
                        Received
                    </Text>
                </View>

            </View>

            <View style={styles.spacerMedium}/>

            <TouchableOpacity style={styles.waitButton} onPress={() => {
            }}>
                <Text style={styles.waitButtonText}>Please wait for {remainingTime} minutes</Text>
            </TouchableOpacity>
            <View style={styles.spacerSmall}/>

            <TouchableOpacity
                style={styles.showAccountButton}
                onPress={() => {

                }}
            >
                <Text style={styles.showAccountText}>Show account number</Text>
            </TouchableOpacity>

            <View style={styles.spacerExtraLarge}/>

            <View style={[styles.paddingHorizontal16, styles.buttonRow]}>
                <View style={styles.flex1}>
                    <ChangePaymentButton/>
                </View>
                <View style={styles.spacingWidth8}/>
                <View style={styles.flex1}>
                    <CancelPaymentButton/>
                </View>
            </View>
            {/*<View style={styles.spacerMedium} />*/}
            {/*<PciDssIcon />*/}
            {/*<View style={styles.spacerExtraLarge} />*/}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: '100%'

    },
    infoText: {
        ...SpotFlowTextStyle.body14Regular,
        textAlign: 'center',
    },
    progressContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    statusColumn: {
        alignItems: 'center',
    },
    flex1: {
        flex: 1
    },
    icon: {
        height: 20,
        width: 20,
    },
    statusText: {
        ...SpotFlowTextStyle.body12Regular,
        color: SpotFlowColors.tone40,
        marginTop: 3,
    },
    progressBarWrapper: {
        flex: 1,
        paddingBottom: 12,
    },
    progressBarRow: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        alignItems: 'center',
        justifyContent: 'center'
    },
    waitButton: {
        paddingVertical: 16,
        borderRadius: 8,
        borderColor: '#C0B5CF',
        borderWidth: 1,
        alignItems: 'center',
        marginHorizontal: 8,
    },
    waitButtonText: {
        ...SpotFlowTextStyle.body14SemiBold,
        color: SpotFlowColors.tone70,
    },
    paddingHorizontal16: {
        paddingHorizontal: 16,
    },
    showAccountButton: {
        paddingVertical: 16,
        borderRadius: 8,
        alignItems: 'center',
        marginHorizontal: 8,
    },
    showAccountText: {
        ...SpotFlowTextStyle.body14Regular,
        color: SpotFlowColors.tone70,
    },
    buttonRow: {
        flexDirection: 'row',
    },
    buttonSpacer: {
        width: 18,
    },
    spacerSmall: {
        height: 16,
    },
    spacerMedium: {
        height: 30,
    },
    spacerLarge: {
        height: 70,
    },
    spacerExtraLarge: {
        height: 64,
    },
    spacingWidth18: {
        width: 18
    },
    spacingWidth8:{
        width: 8,
    }
});

export default TransferStatusCheckView;


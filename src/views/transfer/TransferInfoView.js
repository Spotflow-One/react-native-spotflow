import React, {useState} from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';

// Custom components and styles


import {getPaymentOptionsEnumIcon, PaymentOptionsEnum} from "../PaymentOptionsEnum";
import PaymentOptionsTile from "../PaymentOptionsTile";
import SpotFlowTextStyle from "../utils/SpotflowTextStyle";
import SpotFlowColors from "../utils/SpotflowColors";
import PaymentCard from "../components/PaymentCard";
import AppBar from "../components/AppBar";
import {CancelPaymentButton, ChangePaymentButton} from "../components/CancelPaymentButton";

function TransferInfoView() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const copyTexts = [
        'We’ll complete this transaction automatically once we confirm your transfer.',
        'If you have any issues with this transfer, please contact us via support@spotflow.com',
    ];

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

            <Text style={styles.copyText}>{copyTexts[currentIndex]}</Text>
            <View style={styles.spacerSmall}/>

            <View style={styles.indicatorsContainer}>
                {[0, 1].map((index) => (
                    <Indicator key={index} index={index} currentIndex={currentIndex}/>
                ))}
            </View>
            <View style={styles.spacerLarge}/>

            {currentIndex === 0 ? (
                <TouchableOpacity style={styles.outlinedButton} onPress={() => setCurrentIndex(1)}>
                    <Text style={styles.nextButtonText}>Next</Text>
                </TouchableOpacity>
            ) : (
                <>
                    <TouchableOpacity style={styles.closeButton}>
                        <Text style={styles.closeButtonText}>Close Checkout</Text>
                    </TouchableOpacity>
                    <View style={styles.spacerSmall}/>
                    <TouchableOpacity
                        style={styles.keepWaitingButton}
                        onPress={() => {

                        }}
                    >
                        <Text style={styles.keepWaitingText}>Keep waiting</Text>
                    </TouchableOpacity>
                </>
            )}

            <View style={styles.spacerLarge}/>

            <View style={styles.buttonRow}>
                <ChangePaymentButton/>
                <View style={styles.buttonSpacer}/>
                <CancelPaymentButton/>
            </View>
            <View style={styles.spacerExtraLarge}/>
            <View style={styles.spacerLarge}/>
        </View>
    );
}

const Indicator = ({index, currentIndex}) => (
    <View
        style={[
            styles.indicator,
            currentIndex === index && styles.activeIndicator,
        ]}
    />
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'stretch',
        width: '100%'
    },
    copyText: {
        ...SpotFlowTextStyle.body16SemiBold,
        fontWeight: '400',
        textAlign: 'center',
        paddingHorizontal: 30
    },
    indicatorsContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
    },
    indicator: {
        height: 12,
        width: 12,
        borderRadius: 6,
        borderColor: '#C0B5CF',
        borderWidth: 1,
        marginHorizontal: 4,
    },
    activeIndicator: {
        backgroundColor: SpotFlowColors.primaryBase,
        borderColor: 'transparent',
    },
    outlinedButton: {
        paddingVertical: 16.5,
        borderWidth: 1,
        borderColor: '#C0B5CF',
        borderRadius: 8,
        alignItems: 'center',
        marginHorizontal: 60,
    },
    nextButtonText: {
        ...SpotFlowTextStyle.body14SemiBold,
        color: SpotFlowColors.tone70,
    },
    closeButton: {
        paddingVertical: 16,
        backgroundColor: SpotFlowColors.greenBase,
        borderRadius: 8,
        alignItems: 'center',
        marginHorizontal: 60,
    },
    closeButtonText: {
        ...SpotFlowTextStyle.body14SemiBold,
        color: SpotFlowColors.kcBaseWhite,
    },
    keepWaitingButton: {
        paddingVertical: 16,
        borderRadius: 8,
        alignItems: 'center',
        marginHorizontal: 60,
    },
    keepWaitingText: {
        ...SpotFlowTextStyle.body14Regular,
        color: SpotFlowColors.tone70,
    },
    buttonRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: 30,
    },
    buttonSpacer: {
        width: 18,
    },
    spacerLarge: {
        height: 60,
    },
    spacerSmall: {
        height: 24,
    },
    spacerExtraLarge: {
        height: 64,
    },
});

export default TransferInfoView;

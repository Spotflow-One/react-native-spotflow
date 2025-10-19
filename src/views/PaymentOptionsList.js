import React from 'react';
import { View, StyleSheet } from 'react-native';
import PaymentOptionsTile from './PaymentOptionsTile';
import {getPaymentOptionsEnumTitle,getPaymentOptionsEnumIcon} from "./PaymentOptionsEnum"; // Assuming this is your tile component

const renderPaymentOptions = (paymentMethods, onSelected) => {
    if (!paymentMethods) return [];

    return paymentMethods.map((e, index) => {
        if (!e) {
            return <View key={index} style={styles.emptySpace} />;
        }

        return (
            <View key={index} style={styles.padding}>
                <PaymentOptionsTile
                    icon = {getPaymentOptionsEnumIcon(e)}
                    text={getPaymentOptionsEnumTitle(e)}
                    onTap={() => onSelected(e)}
                />
            </View>
        );
    });
};

const PaymentOptionsList = ({ paymentMethods, onSelected }) => {
    return (
        <View>
            {renderPaymentOptions(paymentMethods, onSelected)}
        </View>
    );
};

const styles = StyleSheet.create({
    padding: {
        paddingVertical: 5,
    },
    emptySpace: {
        height: 0,
    },
});

export default PaymentOptionsList;

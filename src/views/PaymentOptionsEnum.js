import React from 'react';
import {Image, StyleSheet} from 'react-native';

// Define the enum-like object
const PaymentOptionsEnum = {
    CARD: 'card',
    TRANSFER: 'transfer',
    USSD: 'ussd',
};

// Function to convert a string to the corresponding enum value
const paymentOptionsEnumFromString = (string) => {
    const lowerString = string.toLowerCase();
    if (lowerString === 'card') {
        return PaymentOptionsEnum.CARD;
    } else if (lowerString === 'bank_transfer') {
        return PaymentOptionsEnum.TRANSFER;
    } else if (lowerString === 'ussd') {
        return PaymentOptionsEnum.USSD;
    }
    return null;
};

export const getPaymentOptionsEnumIcon = (paymentOption) => {
    switch (paymentOption) {
        case PaymentOptionsEnum.CARD:
            return <Image source={require('../assets/images/payWithCardIcon.png')} style={styles.image}/>; // Replace with the actual path
        case PaymentOptionsEnum.TRANSFER:
            return <Image source={require('../assets/images/pay-with-transfer-icon.png')}/>; // Replace with the actual path
        case PaymentOptionsEnum.USSD:
            return <Image source={require('../assets/images/payWithUssdIcon.png')}/>; // Replace with the actual path
        default:
            return null;
    }
};

const getPaymentOptionsEnumTitle = (paymentOption) => {
    switch (paymentOption) {
        case PaymentOptionsEnum.CARD:
            return 'Pay with Card';
        case PaymentOptionsEnum.TRANSFER:
            return 'Pay with Transfer';
        case PaymentOptionsEnum.USSD:
            return 'Pay with USSD';
        default:
            return '';
    }
};

const styles = StyleSheet.create(
    {
        image: {
            height: 24,
            width: 24,
            resizeMode: 'contain'
        }
    }
)

export {PaymentOptionsEnum, paymentOptionsEnumFromString, getPaymentOptionsEnumTitle};

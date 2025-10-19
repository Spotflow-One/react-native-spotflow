import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import  SpotFlowTextStyle from '../utils/SpotflowTextStyle'
import SpotFlowColors from "../utils/SpotflowColors";
function PaymentCard  (props) {
    return (
        <View style={styles.paddingContainer}>
            <View style={styles.innerContainer}>
                <View style={styles.row}>
                    <Text style={[styles.textBody12, styles.whiteText]}>
                        {props.paymentManager.email}
                    </Text>
                    <Text style={[styles.textBody14, styles.whiteText]}>
                        League Pass
                    </Text>
                </View>

                <View style={styles.spacer8} />

                <View style={styles.divider} />

                <View style={styles.spacer8} />

                <View style={[styles.row, styles.rowEnd]}>
                    <Text style={[styles.textBody14, styles.whiteText]}>Pay</Text>
                    <View style={styles.spacer4} />
                    <Text style={[styles.textBody16SemiBold, styles.whiteText]}>
                        USD 10.00
                    </Text>
                </View>

                <View style={styles.spacer6} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    paddingContainer: {
        paddingHorizontal: 2,
        margin: 0,
    },
    innerContainer: {
        paddingTop: 48,
        paddingBottom: 35,
        paddingHorizontal: 14,
        backgroundColor: SpotFlowColors.primaryBase,
        borderRadius: 12,
        margin: 16
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    rowEnd: {
        justifyContent: 'flex-end',
    },
    spacer8: {
        height: 8,
    },
    spacer6: {
        height: 6,
    },
    spacer4: {
        width: 4,
    },
    divider: {
        height: 1,
        backgroundColor: SpotFlowColors.tone10,
    },
    textBody12: SpotFlowTextStyle.body12Regular,
    textBody14: SpotFlowTextStyle.body14Regular,
    textBody16SemiBold: SpotFlowTextStyle.body16SemiBold,
    whiteText: {
        color: SpotFlowColors.kcBaseWhite,
    },
});

export default PaymentCard;

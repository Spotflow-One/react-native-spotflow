import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, Easing, Dimensions } from 'react-native';
import SpotflowColors from "../utils/SpotflowColors";

const IndeterminateProgressView = () => {
    const width = Dimensions.get('window').width * 0.6; // Get the screen width for responsiveness
    const animation = useRef(new Animated.Value(-width * 0.6)).current;

    useEffect(() => {
        const startAnimation = () => {
            Animated.loop(
                Animated.sequence([
                    Animated.timing(animation, {
                        toValue: width * 1.2, // Move across the screen
                        duration: 1800,       // Adjust speed to match Swift version
                        easing: Easing.linear,
                        useNativeDriver: true,
                    }),
                    Animated.timing(animation, {
                        toValue: -width * 0.6, // Reset to start position
                        duration: 0,
                        useNativeDriver: true,
                    }),
                ])
            ).start();
        };

        startAnimation();
    }, [animation, width]);

    return (
        <View style={[styles.container, { width }]}>
            <View style={styles.backgroundBar} />
            <Animated.View
                style={[
                    styles.progressBar,
                    {
                        transform: [{ translateX: animation }],
                        width: width * 0.26, // Match Swift proportion
                    },
                ]}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        height: 6,
        borderRadius: 8,
        overflow: 'hidden',
        backgroundColor: 'rgba(128, 128, 128, 0.15)',
    },
    backgroundBar: {
        ...StyleSheet.absoluteFillObject,
        borderRadius: 3,
    },
    progressBar: {
        height: 6,
        backgroundColor: SpotflowColors.greenBase,
        borderRadius: 3,
    },
});

export default IndeterminateProgressView;

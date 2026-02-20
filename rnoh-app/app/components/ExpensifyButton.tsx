import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { ExpensifyText } from './ExpensifyText';
import { theme } from '../theme';

interface ExpensifyButtonProps {
    title: string;
    onPress: () => void;
    success?: boolean;
    danger?: boolean;
}

export const ExpensifyButton = ({ title, onPress, success, danger }: ExpensifyButtonProps) => {
    let backgroundColor = theme.link;
    if (success) backgroundColor = theme.success;
    if (danger) backgroundColor = theme.danger;

    return (
        <TouchableOpacity 
            style={[styles.button, { backgroundColor }]} 
            onPress={onPress}
            activeOpacity={0.8}
        >
            <ExpensifyText style={styles.text}>{title}</ExpensifyText>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: 150,
    },
    text: {
        fontWeight: 'bold',
        color: '#FFFFFF', // Contrast color
    }
});

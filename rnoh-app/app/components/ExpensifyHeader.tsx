import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ExpensifyText } from './ExpensifyText';
import { theme } from '../theme';

interface ExpensifyHeaderProps {
    title: string;
}

export const ExpensifyHeader = ({ title }: ExpensifyHeaderProps) => {
    return (
        <View style={styles.header}>
            <ExpensifyText style={styles.title}>{title}</ExpensifyText>
        </View>
    );
};

const styles = StyleSheet.create({
    header: {
        height: 80,
        backgroundColor: theme.highlightBG,
        paddingHorizontal: 20,
        justifyContent: 'center',
        borderBottomWidth: 1,
        borderBottomColor: theme.border,
        paddingTop: 20,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
    }
});

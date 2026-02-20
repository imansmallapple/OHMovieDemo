import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { ExpensifyText } from './ExpensifyText';
import { theme } from '../theme';

interface ExpensifyCardProps {
    title: string;
    description?: string;
    onPress?: () => void;
}

export const ExpensifyCard = ({ title, description, onPress }: ExpensifyCardProps) => {
    return (
        <TouchableOpacity 
            style={styles.card} 
            onPress={onPress}
            disabled={!onPress}
            activeOpacity={0.8}
        >
            <ExpensifyText style={styles.title}>{title}</ExpensifyText>
            {description && (
                <ExpensifyText supporting style={styles.description}>
                    {description}
                </ExpensifyText>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: theme.highlightBG,
        padding: 20,
        borderRadius: 12,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: theme.border,
        width: '100%',
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    description: {
        fontSize: 14,
    }
});

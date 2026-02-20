import React from 'react';
import { Text, TextProps, StyleSheet } from 'react-native';
import { theme } from '../theme';

interface ExpensifyTextProps extends TextProps {
    supporting?: boolean;
}

export const ExpensifyText = ({ style, supporting, children, ...props }: ExpensifyTextProps) => {
    return (
        <Text 
            style={[
                styles.base, 
                { color: supporting ? theme.textSupporting : theme.text },
                style
            ]} 
            {...props}
        >
            {children}
        </Text>
    );
};

const styles = StyleSheet.create({
    base: {
        fontSize: 16,
        fontFamily: 'System', // Standard for Harmony
    }
});

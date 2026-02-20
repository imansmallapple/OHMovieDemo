/**
 * Copyright 2016 Facebook, Inc.
 *
 * You are hereby granted a non-exclusive, worldwide, royalty-free license to
 * use, copy, modify, and distribute this software in source code or binary
 * form for use in connection with the web services and APIs provided by
 * Facebook.
 */

import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { Text, Paragraph, Heading4 } from '../../common/F8Text';
import F8Colors from '../../common/F8Colors';

interface FAQ {
  question: string;
  answer: string;
}

interface Props {
  title?: string;
  faqs: FAQ[];
  style?: ViewStyle;
}

const CommonQuestions = ({ title, faqs, style }: Props) => {
  return (
    <View style={style}>
      {title && <Heading4 style={styles.title}>{title.toUpperCase()}</Heading4>}
      {faqs.map((faq, index) => (
        <View key={index} style={styles.row}>
          <Paragraph>
            <Text style={styles.question}>{faq.question} </Text>
            <Text>{faq.answer}</Text>
          </Paragraph>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  title: {
    marginBottom: 10,
  },
  row: {
    marginVertical: 12,
  },
  question: {
    fontWeight: 'bold',
    color: F8Colors.tangaroa,
  }
});

export default CommonQuestions;

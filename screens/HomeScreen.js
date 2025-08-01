// screens/HomeScreen.js

import React from 'react';
import { View, Text, Button } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>フランスクイズへようこそ！</Text>
      <Button
        title="クイズを始める"
        onPress={() => navigation.navigate('Quiz')}
      />
    </View>
  );
}


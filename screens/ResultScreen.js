import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function ResultScreen({ route, navigation }) {
  const { score, total } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.result}>あなたのスコアは {score} / {total} です！</Text>
      <Button title="もう一度挑戦する" onPress={() => navigation.replace('Quiz')} />
      <Button title="ホームに戻る" onPress={() => navigation.popToTop()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  result: { fontSize: 24, marginBottom: 30 },
});


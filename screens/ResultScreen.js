import React from 'react';
import { View, Text, Button, StyleSheet, TouchableOpacity } from 'react-native';

export default function ResultScreen({ route, navigation }) {
  const { score, total } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎉 結果発表 🎉</Text>
      <Text style={styles.result}>あなたのスコアは</Text>
      <Text style={styles.score}>{score} / {total}</Text>

      <TouchableOpacity style={styles.button} onPress={() => navigation.replace('Quiz')}>
        <Text style={styles.buttonText}>もう一度挑戦する</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, styles.secondaryButton]} onPress={() => navigation.popToTop()}>
        <Text style={styles.buttonText}>ホームに戻る</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fefce8',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#2c3e50',
  },
  result: {
    fontSize: 20,
    marginBottom: 10,
    color: '#444',
  },
  score: {
    fontSize: 36,
    fontWeight: 'bold',
    marginBottom: 40,
    color: '#3498db',
  },
  button: {
    backgroundColor: '#3498db',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginVertical: 10,
    width: '80%',
    alignItems: 'center',
  },
  secondaryButton: {
    backgroundColor: '#95a5a6',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
});


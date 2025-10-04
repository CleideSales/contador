import React, { useState, useEffect } from 'react';
import { View, Text, Button } from 'react-native';

export default function App() {
  const [count, setCount] = useState(0);

 useEffect(() => {
  if (count === 5) {
    console.log("Contador atingiu o meio do caminho!");
    alert("Contador atingiu o meio do caminho!");
  }
}, [count]);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 30, marginBottom: 20 }}>Contador: {count}</Text>
      <Button title="Adicionar +1" onPress={() => setCount(c => c + 1)} />
      <View style={{ height: 10 }} />
      <Button title="Reset" onPress={() => setCount(0)} />
    </View>
  );
}

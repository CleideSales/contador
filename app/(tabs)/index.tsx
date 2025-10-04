import React, { useEffect, useState } from 'react';
import { Button, Text, View } from 'react-native';

export default function App() {
  const [count, setCount] = useState(0);

 useEffect(() => {
  if (count === 5) {
    console.log("meio caminho andado!");
    alert("meio caminho andado!");
  }
}, [count]);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 35, marginBottom: 25 }}>Contador: {count}</Text>
      <Button title="Adicionar +1" onPress={() => setCount(c => c + 1)} />
      <View style={{ height: 15 }} />
      <Button title="Reset" onPress={() => setCount(0)} />
    </View>
  );
}

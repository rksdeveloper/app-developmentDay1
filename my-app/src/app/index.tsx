import React from 'react';
import { TouchableOpacity, View, Text, Image, Button } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
const name = 'harry';
let age = 39;
var email = 'abcd@gmail.com';
const App = () => {
  return (
    <View style={{margin:30}}>
      <Text style={{ fontSize: 30 }}>{name}</Text>
      <Text style={{ fontSize: 30 }}>{age}</Text>
      <Text style={{ fontSize: 30 }}>{email}</Text>
    </View>

  );
};
export default App;
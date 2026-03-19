import React from 'react';
import { View, Text } from 'react-native';
const App = () => {
  return (
    <View>
      <Text style={{ fontSize: 30 }}>Hello Tony</Text>
      <UserData/>
      <CompanyData/>

    </View>
  );
};
const UserData = () => {
  return (
    <View>
      <Text style={{ fontSize: 30 }}> Name:Tony</Text>
      <Text style={{ fontSize: 30 }}> Age:55</Text>
      <Text style={{ fontSize: 30 }}> email:tony@test.com</Text>
    </View>
  );

}
const CompanyData = () => {
  return (
    <View>
      <Text style={{ fontSize: 30 }}> CompanyName:Stark Industries</Text>
      <Text style={{ fontSize: 30 }}> Role:CEO</Text>
      <Text style={{ fontSize: 30 }}> Location:New York</Text>
    </View>
  );

}
export default App;
import React from 'react';
import { View, Text } from 'react-native';
import StudentsData from  './components/StudentsData';
import CompanyData from './components/CompanyData';
import UserData from './components/UserData';
const App = () => {
  return (
    <View>
      <StudentsData />
      <UserData/>
      <CompanyData/>
      
    </View>
  );
};



export default App;
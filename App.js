//import { StatusBar } from 'expo-status-bar';
import {StyleSheet, Text, View, Alert, TouchableOpacity, Image} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import TitleScreen from './TitleScreen';
import LoginScreen from './Login';
import { useState } from 'react';
import SignUpScreen from './SignUp';

const Stack = createStackNavigator();

export default function App() {
  const [showTitleScreen, setShowTitleScreen] = useState(true);

    return (
      <NavigationContainer>
        <Stack.Navigator initialRouteName="TitleScreen">
          <Stack.Screen name="TitleScreen" component={TitleScreen} options={{ headerShown: false }} />
          <Stack.Screen name="LoginScreen" component={LoginScreen} options={{ headerTitle: 'Login' }} />
          <Stack.Screen name="SignUpScreen" component={SignUpScreen} option={{headerTitle: 'SignUp'}} />
        </Stack.Navigator>
      </NavigationContainer>
    );
    }

const viewStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#235880',
    alignItems: 'center',
  },
  // ... other styles from your viewStyles
});

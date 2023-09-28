import React from 'react';

import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const onPress = () => Alert.alert('Under Construction');

const TitleScreen = () => {
    const navigation = useNavigation();

  const navigateToLoginScreen = () => {

    navigation.navigate('LoginScreen');
};
  const navigateToSignupScreen = () => {
    navigation.navigate('SignUpScreen');
  }

    return (
        <View style={viewStyles.container}>
      <View style={viewStyles.topBar}>
   { /*    <Image source={require('.')} />*/}
      </View>
      <View style={viewStyles.content}>
        <Text style={textStyles.title}>myAphasia</Text>
        <Text style={textStyles.textStyle}>A personal SLP, right in your pocket</Text>
      </View>
      <View style={viewStyles.container2}>
        <Text style={textStyles.heading2}>Get Started:</Text>
        <View style={viewStyles.buttonContainer}>
          <TouchableOpacity onPress={navigateToSignupScreen} sytle={viewStyles.buttonContainer}>
            <Text style={textStyles.buttonText}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={{flexDirection:'row', alignItems: 'center',bottom: 2, marginLeft: 20, marginRight: 20}}>
        <View style ={{flex: 1, height: 2, backgroundColor: 'white'}}/>
      </View>
      <View style={{flexDirection:'row', alignItems: 'center', marginLeft: 20, marginRight: 20}}>
        <View style ={{flex: 1, height: 2, backgroundColor: 'white'}}/>
      </View>
      <View style={viewStyles.container3}>
        <Text style={textStyles.heading2}>Returning Users:</Text>
        <View style={viewStyles.buttonContainer}>
          <TouchableOpacity onPress={navigateToLoginScreen} sytle={viewStyles.buttonContainer}>
            <Text style={textStyles.buttonText}>Log In</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
    )
}


const viewStyles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#235880',
      alignItems: 'center',
    },
  
    topBar: {
      backgroundColor: '#091620',
      height: '7%',
      position: 'absolute',
      width: '100%',
    },
  
    content: {
      top: '7%',
      justifyContent: 'top',
    },
    container2: {
      flex: 1,
      alignItems: 'center',
      top: 125,
    },
    buttonContainer: {
      margin: 20,
      width: 250,
      height: 85,
      backgroundColor: '#0d2130',
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center',
    },
    container3: {
      flex: 1,
      alignItems: 'center',
      top: 75,
    }
  });
  
  const textStyles = StyleSheet.create({
    title: {
      color: '#F4F1DE',
      fontSize: 60,
      fontFamily: 'Verdana',
      position: 'relative',
      //top: '0%',
    },
  
    textStyle: {
      fontWeight: 'bold',
      color: '#F4F1DE',
      position: 'relative',
    },
  
    heading2: {
      color: '#F4F1DE',
      fontSize: 40,
      fontFamily: 'Verdana',
      position: 'relative',
      justifyContent: 'center',
    },
    buttonText:{
      fontSize: 50,
      color: '#F4F1DE',
      fontFamily: 'Verdana',
    }
  });

  export default TitleScreen;
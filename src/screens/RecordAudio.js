import React from 'react';

import { View, Text, StyleSheet, TouchableOpacity, TouchableHighlight, Alert, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFonts } from 'expo-font';

const RecordAudio = ({ navigation }) => {
  const [loaded] = useFonts({
    'LeagueSpartan-Regular': require('../../assets/fonts/LeagueSpartan-Regular.ttf'),
    'LeagueSpartan-Medium': require('../../assets/fonts/LeagueSpartan-Medium.ttf'),
  });
  
  if(!loaded) {
    return null;
  }

  return (
    <View style={viewStyles.container}>
      <View style={viewStyles.topBar}></View>
      <Image style={cornerLogo.cornerLogo} source={require('../../assets/myAphasia.png')} />
      <View style={viewStyles.backBar}>
        <TouchableHighlight onPress={() => navigation.goBack()} style={viewStyles.backButton}>
          <View>
            <Text style={textStyles.backText}>Back</Text>
          </View>
        </TouchableHighlight>
      </View>
      <View style={viewStyles.headerContent}>
        <Text style={textStyles.headerName}>Hang tight, I'm listening in!</Text>
      </View>
      <View style={viewStyles.mainContent}>
        <Image style={viewStyles.image} source={require('../../assets/recording-animation.gif')} />
      </View>
      <View style={viewStyles.buttonContent}>
        <TouchableHighlight onPress={() => navigation.navigate("topics_screen")} style={viewStyles.button}>
          <View>
            <Text style={textStyles.buttonText}>Continue</Text>
          </View>
        </TouchableHighlight>
        <TouchableHighlight onPress={() => navigation.navigate("transcript_screen")} style={viewStyles.button}>
          <View>
            <Text style={textStyles.buttonText}>Transcript</Text>
          </View>
        </TouchableHighlight>
      </View>
    </View>
  )
}

const viewStyles = StyleSheet.create({
  container: {
    flex: 2,
    backgroundColor: '#235880',
    alignItems: 'center',
  },

  topBar: {
    backgroundColor: '#091620',
    height: '7%',
    position: 'absolute',
    width: '100%',
  },

  headerContent: {
    //backgroundColor: '#666666',
    flex: 1,
    justifyContent: 'top',
    width: "100%"
  },

  mainContent: {
    //backgroundColor: '#444444',
    flex: 4,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },

  buttonContent: {
    flex: 2,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },

  backBar: {
    //backgroundColor: '#ffffff',
    marginTop: "16%",
    flex: 1,
    width: "100%",
    justifyContent: "center",
  },

  button: {
    margin: 10,
    width: "90%",
    height: "30%",
    backgroundColor: '#0d2130',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },

  backButton: {
    margin: 10,
    width: "70%",
    height: "40%",
    backgroundColor: '#0d2130',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },

  image: {
    width: "80%",
    height: "80%",
  },
  backButton: {
    margin: 10,
    width: "30%",
    height: "40%",
    backgroundColor: '#0d2130',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

const textStyles = StyleSheet.create({
  headerName: {
    margin: 5,
    color: '#F4F1DE',
    fontSize: 32,
    marginTop: "5%",
    textAlign: "center",
    fontFamily: 'LeagueSpartan-Medium',
    position: 'relative',
    //top: '0%',
  },

  buttonText: {
    fontSize: 40,
    textAlign: "center",
    color: '#F4F1DE',
    fontFamily: 'LeagueSpartan-Medium',
  },

  backText: {
    fontFamily: 'LeagueSpartan-Medium',
    textAlign: "center",
    color: '#F4F1DE',
    fontSize: 24,
  }
});

const cornerLogo = StyleSheet.create({
  cornerLogo: {
    position: 'absolute',
    width: "30%",
    height: "10%",
    top: "4%",
    right: "0%",
  }
});

export default RecordAudio;
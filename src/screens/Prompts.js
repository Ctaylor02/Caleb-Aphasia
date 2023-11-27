import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, TouchableOpacity, Dimensions, TouchableHighlight, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import axios from "axios";

const Prompts = ({ route, navigation }) => {
  const [loaded] = useFonts({
    'LeagueSpartan-Regular': require('../../assets/fonts/LeagueSpartan-Regular.ttf'),
    'LeagueSpartan-Medium': require('../../assets/fonts/LeagueSpartan-Medium.ttf'),
  });

  const incomingInfo = route.params;
  const threadID = incomingInfo.threadID;
  const prompts = incomingInfo.prompts;
  const opinion = incomingInfo.opinion;
  console.log(threadID)
  console.log(prompts)

  if(!loaded) {
    return null;
  }

  const screenWidth = Dimensions.get('window').width;
  const screenHeight = Dimensions.get('window').height;
  const cornerLogo = StyleSheet.create({
    cornerLogo: {
      position: 'absolute',
      width: "30%",
      height: "10%",
      top: "4%",
      right: "0%",
    }
  });

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#235880',
      //alignItems: 'center',
      //justifyContent: 'center',
    },
    topBar: {
      backgroundColor: '#091620',
      height: '7%',
      position: 'absolute',
      width: '100%',
    },
    backBar: {
      //backgroundColor: '#ffffff',
      marginTop: "16%",
      flex: .2,
      width: "100%",
      justifyContent: "center",
    },
    backButton: {
      margin: 10,
      width: "30%",
      height: "45%",
      backgroundColor: '#0d2130',
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center',
    },
    topText: {
      marginTop: screenHeight * .01,
      marginBottom: screenHeight * .1,
      alignItems: 'center',
      justifyContent: 'center',
      marginLeft: '5%',
      marginRight: '5%',
    },
    content: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: '10%',
    },
    textContainer: {
      alignItems: 'center',
      justifyContent: 'space-between', // Use 'space-between' to evenly distribute elements
      backgroundColor: '#0d2130',
      paddingVertical: 20,
      marginBottom: screenHeight * .05,
    },
    button: {
      fontFamily: 'LeagueSpartan-Medium',
      fontSize: 12,
      margin: '5%',
      width: screenWidth * .95,
      height: screenHeight * .1,
      backgroundColor: '#0d2130',
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center',
    },
    button2: {
      fontFamily: 'LeagueSpartan-Medium',
      fontSize: 12,
      marginBottom: '2%',
      margrinTop: '5%',
      width: screenWidth * .95,
      height: screenHeight * .06,
      backgroundColor: '#0d2130',
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center',
    },
    buttonTop: {
      fontFamily: 'LeagueSpartan-Medium',
      fontSize: 12,
      margin: '10%',
      width: screenWidth * .25,
      height: screenHeight * .06,
      backgroundColor: '#0d2130',
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center',
    },
    topButton: {
      alignSelf: 'flex-start'
    },
  });

  const backToHome = () => {
    axios.get("https://us-central1-aphasia-app-405622.cloudfunctions.net/cleanup", {
        params: {
          threadID: threadID,
        }
      })
      .then(function (response) {
        // Handle the response data here
        console.log(response)
        navigation.navigate("main_screen");
      })
      .catch(function (error) {
        // Handle errors here
        console.error(error);
      });
  }

  return (
    <View style={styles.container}>
    <View style={styles.topBar}></View>
      <Image style={cornerLogo.cornerLogo} source={require('../../assets/myAphasia.png')} />
      <View style={styles.backBar}>
        <TouchableHighlight onPress={() => navigation.goBack()} style={styles.backButton}>
            <Text style={textStyles.backText}>Back</Text>
        </TouchableHighlight>
      </View>
      <View style={styles.topText}>
        <Text style={textStyles.headerText}>Here are some prompts to help you talk about:</Text>
        <Text style={textStyles.editText}>{opinion}</Text>
      </View>
      <View style={styles.content}>
        <View style={styles.textContainer}>
        <Text style={textStyles.mainText}>{prompts["prompt1"]}</Text>
        <Text style={textStyles.mainText}>{prompts["prompt2"]}</Text>
        <Text style={textStyles.mainText}>{prompts["prompt3"]}</Text>
        </View>
        <TouchableOpacity style={styles.button2} onPress={backToHome}>
              <Text style={textStyles.buttonText}>Start Over</Text>
            </TouchableOpacity>
        <StatusBar style="auto" />
      </View>
    </View>
  );
}



const textStyles = StyleSheet.create({
  headerText: {
    fontSize: 24,
    color: '#FFFFFF',
    fontFamily: 'LeagueSpartan-Medium',
    textAlign: 'center',
  },
  editText: {
    fontSize: 24,
    color: '#FFFFFF',
    fontFamily: 'LeagueSpartan-Medium',
    textAlign: 'center',
    textDecorationLine: 'underline',
  },
  mainText:{
    fontSize: 16,
    color: '#FFFFFF',
    fontFamily: 'LeagueSpartan-Medium',
    textAlign: 'center',
    padding: '10%',
    
  },
  buttonText: {
    fontSize: 24,
    color: '#F4F1DE',
    fontFamily: 'LeagueSpartan-Medium',
  },
  topBar: {
    backgroundColor: '#091620',
    height: '7%',
    position: 'absolute',
    width: '100%',
  },
  backText: {
    fontFamily: 'LeagueSpartan-Medium',
    textAlign: "center",
    color: '#F4F1DE',
    fontSize: 24,
  },
});

export default Prompts;
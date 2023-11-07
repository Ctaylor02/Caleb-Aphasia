import React, { useState, useEffect } from 'react';

import { View, Text, StyleSheet, TouchableOpacity, Alert, Image, KeyboardAvoidingView, Keyboard, TouchableWithoutFeedback, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFonts } from 'expo-font';

const personalityQuestions = require('../../assets/personality-questions.json');

const QuestionsScreen = ({ navigation }) => {
  const [loaded] = useFonts({
    'LeagueSpartan-Regular': require('../../assets/fonts/LeagueSpartan-Regular.ttf'),
    'LeagueSpartan-Medium': require('../../assets/fonts/LeagueSpartan-Medium.ttf'),
  });
   
  const [questionText, setQuestionText] = useState('hello');
  const [numRem, setNumRem] = useState(1);
  const [remainingText, setRemainingText] = useState(numRem + '/3 Questions Complete')

  const getQuestion = () => {
    rand = Math.floor(Math.random() * 21 + 1)
    setQuestionText(personalityQuestions["personality-questions"][rand.toString()]);
  }

  const skipQuestion = () => {
    setNumRem(numRem + 1);
    if(numRem < 3) {
      
    }
    else {
      navigation.replace("main_screen")
    }
  }

  const submitQuestion = () => {
    //post answer to firebase
    setNumRem(numRem + 1);
    if(numRem < 3) {
      
    }
    else {
      navigation.replace("main_screen")
    }
  }

  useEffect(() => {
    getQuestion();
  }, []);

  useEffect(() => {
    if (numRem < 4) {
      setRemainingText(`${numRem}/3 Questions Complete`);
      getQuestion()
    }
  }, [numRem]);

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={containers.mainContainer}>
        <View style={components.topBar}>
          { /*    <Image source={require('.')} />*/}
        </View>
        <Image style={cornerLogo.cornerLogo} source={require('../../assets/myAphasia.png')} />
        <View style={containers.headerContainer}>
          <Text style={textStyles.title}>Personality Questions</Text>
        </View>
        <View style={containers.questionContainer}>
          <Text style={textStyles.heading2}>{questionText}</Text>
          <TextInput
            style={[components.inputField, { color: 'black' }]}
            placeholder="Enter Answer"
            fontSize={18}
            multiline={true}
          />
          <Text style={textStyles.heading3}>{remainingText}</Text>
        </View>
        <View style={containers.buttonContainer}>
          <View style={containers.singleButtonContainer}>
            <TouchableOpacity style={[components.button, { backgroundColor: '#0d2130', height: 75, width: '80%' }]}>
              <Text style={textStyles.buttonText} onPress={skipQuestion}>Skip</Text>
            </TouchableOpacity>
          </View>
          <View style={containers.singleButtonContainer}>
            <TouchableOpacity style={[components.button, { backgroundColor: '#0d2130', height: 75, width: '80%' }]}>
              <Text style={textStyles.buttonText} onPress={submitQuestion}>Submit</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </TouchableWithoutFeedback>

  )
}

const containers = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#235880',
    alignItems: 'center',
  },

  headerContainer: {
    marginTop: "15%",
    flex: 3,
    width: "100%",
    justifyContent: 'center',
    alignItems: 'center',
  },

  questionContainer: {
    flex: 4,
    width: "100%",
    alignItems: 'center',
  },

  buttonContainer: {
    flex: 2,
    flexDirection: 'row',
    width: "100%",

  },

  singleButtonContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  }

});

const components = StyleSheet.create({

  topBar: {
    backgroundColor: '#091620',
    height: '7%',
    position: 'absolute',
    width: '100%',
  },

  inputField: {
    fontFamily: 'LeagueSpartan-Medium',
    width: '90%',
    backgroundColor: '#F4F1DE',
    margin: 10,
    padding: 15,
    borderRadius: 5,
    fontSize: 24,
    color: 'black',
  },

  button: {
    backgroundColor: '#0d2130',
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

const textStyles = StyleSheet.create({
  title: {
    color: '#F4F1DE',
    fontSize: 60,
    fontFamily: 'LeagueSpartan-Medium',
    fontWeight: '500',
    position: 'relative',
    textAlign: "center",
    //top: '0%',
  },

  textStyle: {
    color: '#F4F1DE',
    position: 'relative',
    fontSize: 20,
    fontFamily: 'LeagueSpartan-Medium',
  },

  heading2: {
    color: '#F4F1DE',
    fontSize: 28,
    fontFamily: 'LeagueSpartan-Medium',
    position: 'relative',
    justifyContent: 'center',
  },

  heading3: {
    color: '#F4F1DE',
    fontSize: 20,
    fontFamily: 'LeagueSpartan-Medium',
    position: 'relative',
    justifyContent: 'center',
  },

  buttonText: {
    fontSize: 30,
    color: '#F4F1DE',
    fontFamily: 'LeagueSpartan-Medium',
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

export default QuestionsScreen;
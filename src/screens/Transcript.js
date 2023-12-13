import React, { useState, useEffect } from 'react';

import { View, Text, StyleSheet, TouchableOpacity, TouchableHighlight, Alert, Image, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import axios from "axios"
import { useFonts } from 'expo-font';


const Transcript = ({ route, navigation }) => {
  const incomingInfo = route.params;
  const transcriptText = incomingInfo.transcriptText
  //const transcriptText = "How did you feel about the wine that we brought to Thanksgiving? It was really good. A lot of people liked it, but my puppy said it was too bitter. Really? I didn't think it was bitter at all. I thought it was kind of sweet. Yeah, your puppy's crazy. He was the one eating the dry ass turkey straight out of the little thing. He's like, oh, these are so good. I'm sitting there choking down my third piece, trying to be polite. No, that's because he drenches it in gravy. That would make sense. See, it was like, I don't know, it powderized in my mouth. You know what I mean? That's how it is every year. That's why I don't eat her a lot. Did you see? I didn't even eat all of her turkey. No, I saw that. I ate one piece to be nice and left it at that dude, I saw a video on TikTok of somebody cutting into a turkey and it was literally, like, spilling juice out. Yeah. And I'm like that shit. Looks fire. Yeah, I want a piece of that. But unfortunately, I've only had dry ass, pussy ass turkey my whole life. I think it's because people always want to make these big turkeys, and the bigger the turkey is, the harder it is to cook it properly. I don't think that's why. I think it's because they don't season it properly. They don't dress the turkey properly. A lot of people nowadays, people who are in our generation, when they make turkey, they have, like a nice garlic butter mixture thing that they make, and it's like a fucking bunch of butter. And they shove it under the skin, they shove it in the turkey all in there, and it's a lot of butter. It looks like you're going to get diabetes after you eat that turkey. Good. It's Thanksgiving. It should be it."
  console.log("text:", transcriptText)
  
  // if(!loaded) {
  //   return null;
  // }
  const backToRecord =() =>{
    navigation.navigate("recordaudio_screen", { transcript: transcriptText });
    console.log("back")
  }


  return (
    <View style={viewStyles.container}>
      <View style={viewStyles.topBar}></View>
      <Image style={cornerLogo.cornerLogo} source={require('../../assets/myAphasia.png')} />
      <View style={viewStyles.backBar}>
        <TouchableHighlight onPress={() => backToRecord()} style={viewStyles.backButton}>
          <View>
            <Text style={textStyles.backText}>Back</Text>
          </View>
        </TouchableHighlight>
      </View>
      <View style={viewStyles.headerContent}>
        <Text style={textStyles.headerName}>Conversation Transcript:</Text>
      </View>
      <View style={viewStyles.mainContent}>
      <ScrollView>
        <Text style={textStyles.mainText}>{transcriptText} </Text>
        </ScrollView>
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
    flex: 6,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: "20%"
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

  mainText: {
    fontSize: 24,
    textAlign: "center",
    color: '#F4F1DE',
    fontFamily: 'LeagueSpartan-Medium',
  },

  backText: {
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

export default Transcript;
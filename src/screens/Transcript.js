import React, { useState, useEffect } from 'react';

import { View, Text, StyleSheet, TouchableOpacity, TouchableHighlight, Alert, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import axios from "axios"
import { useFonts } from 'expo-font';

const assembly = axios.create({
  baseURL: "https://api.assemblyai.com/v2",
  headers: {
    authorization: "79852280301a4f02bc77f875335fd573",
    "content-type": "application/json",
    "transfer-encoding": "chunked",
  },
})

const Transcript = ({ route, navigation }) => {
  const [transcriptText, setTranscriptText] = useState("Waiting for transcript");
  const incomingInfo = route.params;
  //const transcriptID = incomingInfo.transcriptID
  const transcriptID = '6fgv9mrkzu-be10-405e-bf19-886b7b4a74b9'

  // const checkStatusHandler = async () => {
  //   console.log("getting transcript");
  //   console.log(transcriptID);
  //   const url = `/transcript/${transcriptID}`;
  //   console.log(url)
  //   try {
  //     const res = await assembly.get(url);
  //     const transcriptionData = res.data;
  //     setTranscriptText(transcriptionData.text);
  //     console.log(transcriptionData.text)
  //   } catch (err) {
  //     console.error(err);
  //   }
  // };

  useEffect(() => {
    if (transcriptID !== "") {
      checkStatusHandler(transcriptID);
    }
  }, [transcriptID]); // Add transcriptID as a dependency for useEffect

  
  // if(!loaded) {
  //   return null;
  // }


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
        <Text style={textStyles.headerName}>Conversation Transcript:</Text>
      </View>
      <View style={viewStyles.mainContent}>
        <Text style={textStyles.mainText}>{transcriptText} </Text>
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
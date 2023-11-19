import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TouchableHighlight, Alert, Image } from 'react-native';
import { Audio } from 'expo-av';
import { useNavigation } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import * as FileSystem from 'expo-file-system';
import axios from "axios"

const recordingOptions = {
  android: {
    extension: '.m4a',
    outputFormat: Audio.RECORDING_OPTION_ANDROID_OUTPUT_FORMAT_MPEG_4,
    audioEncoder: Audio.RECORDING_OPTION_ANDROID_AUDIO_ENCODER_AAC,
    sampleRate: 44100,
    numberOfChannels: 1,
    bitRate: 128000,
  },
  ios: {
    extension: '.wav',
    audioQuality: Audio.RECORDING_OPTION_IOS_AUDIO_QUALITY_HIGH,
    sampleRate: 44100,
    numberOfChannels: 1,
    bitRate: 128000,
    linearPCMBitDepth: 16,
    linearPCMIsBigEndian: false,
    linearPCMIsFloat: false,
  },
}
const assembly = axios.create({
    baseURL: "https://api.assemblyai.com/v2",
    headers: {
      authorization: "79852280301a4f02bc77f875335fd573",
      "content-type": "application/json",
      "transfer-encoding": "chunked",
    },
  })

const RecordAudio = ({ navigation }) => {

  const [loaded] = useFonts({
    'LeagueSpartan-Regular': require('../../assets/fonts/LeagueSpartan-Regular.ttf'),
    'LeagueSpartan-Medium': require('../../assets/fonts/LeagueSpartan-Medium.ttf'),
  });

  const [recording, setRecording] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [audioPermission, setAudioPermission] = useState(null);
  const [transcriptID, setTranscriptID] = useState("")
  const [transcriptData, setTranscriptData] = useState("")
  const [transcript, setTranscript] = useState("")
  const [uri, setURI] = useState("")
  const [transcriptText, setTranscriptText] = useState("");
  
  useEffect(() => {
      async function getPermission() {
        await Audio.requestPermissionsAsync().then((permission) => {
          console.log('Permission Granted: ' + permission.granted);
          setAudioPermission(permission.granted)
        }).catch(error => {
          console.log(error);
        });
      }
      // Call function to get permission
      getPermission()
      // Cleanup upon first render
      return () => {
        if (isRecording) {
          stopRecording();
        }
      };
    }, []);

    useEffect(() => {
    if (transcriptID !== "") {
      getTranscription(transcriptID);
    }
  }, [transcriptID]); // Add transcriptID as a dependency for useEffect

    async function startRecording() {
      try {
        // needed for IoS
        if (audioPermission) {
          await Audio.setAudioModeAsync({
            allowsRecordingIOS: true,
            playsInSilentModeIOS: true,
            // allowsRecordingIOS: true,
            // interruptionModeIOS: Audio.INTERRUPTION_MODE_IOS_DO_NOT_MIX,
            // playsInSilentModeIOS: true,
            // shouldDuckAndroid: true,
            // interruptionModeAndroid: Audio.INTERRUPTION_MODE_ANDROID_DO_NOT_MIX,
            // playThroughEarpieceAndroid: true,
          })
        }
        const recording = new Audio.Recording();
        console.log('Starting Recording')
        await recording.prepareToRecordAsync(recordingOptions);
        await recording.startAsync();
        setRecording(recording);
        setIsRecording(true);
      } catch (error) {
          console.log(error);
          stopRecording();
      }

  }
  const getTranscription = async () => {
    console.log("getting transcript");
    console.log(transcriptID);
    const url = `/transcript/${transcriptID}`;
    console.log(url)
    try {
      const res = await assembly.get(url);
      console.log("respone", res)
      const transcriptionData = res.data;
      setTranscriptText(transcriptionData.text);
      console.log(transcriptionData.text)
    } catch (err) {
      console.error(err);
    }
  };
  

//fix
async function stopRecording() {
  try {
    if (isRecording) {
      console.log("stopped recording");

      // Stop and unload recording
      await recording.stopAndUnloadAsync();
      const newURI = recording.getURI()
      setURI(newURI);
      // const playbackObject = new Audio.Sound();
      // await playbackObject.loadAsync({uri: newURI});
      // await playbackObject.playAsync();
      
      setIsRecording(false);

      // Prepare FormData for upload
      const newFormData = new FormData();
      newFormData.append('file', {
        uri: newURI,
        type: Platform.OS === 'ios' ? 'audio/x-wav' : 'audio/m4a',
        name: Platform.OS === 'ios' ? `${Date.now()}.wav` : `${Date.now()}.m4a`,
      });
      //console.log("this is the uri: " + newURI)
      // Upload the recording
      console.log("uploading")
      const response = await axios.post('http://35.40.255.8:3005/upload', newFormData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      console.log('Success:', response.data);
      setTranscriptID(response.data.id);
     }
  } catch (error) {
    console.error('Error during recording or upload:', error);
  }
  setRecording(null);
}

  async function handleRecordButtonPress() {
    if (recording) {
      const audioUri = await stopRecording(recording);
      if (audioUri) {
      }
    } else {
      await startRecording();
    }
  }

  const navigateToTranscriptScreen = () => {
    if (transcriptText) {
      navigation.navigate("transcript_screen", { transcriptText });
    } else {
      // Handle the case when transcriptID is not available yet
      console.warn("Transcript text is not available yet.");
      getTranscription()
    }
  }
  const navigateToTopicsScreen = () => {
    if (transcriptText) {
      navigation.navigate("topics_screen", { transcriptText });
    } else {
      // Handle the case when transcriptID is not available yet
      console.warn("Transcript text is not available yet.");
      getTranscription()
    }
  }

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
        <Image style={viewStyles.image} source={require('../../assets/myAphasia.png')} />
      </View>
      <View style={viewStyles.buttonContent}>
        <View style={viewStyles.flexButton}>
        <TouchableHighlight onPress={navigateToTopicsScreen} style={viewStyles.button}>
          <View>
            <Text style={textStyles.buttonText}>Continue</Text>
          </View>
        </TouchableHighlight>
        <TouchableHighlight onPress={handleRecordButtonPress} style={viewStyles.button}>
          <View>
            <Text style={textStyles.buttonText}>Record</Text>
          </View>
        </TouchableHighlight>
        </View>
        <TouchableHighlight onPress={navigateToTranscriptScreen} style={viewStyles.transcriptButton}>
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

  transcriptButton: {
    margin: 10,
    width: "90%",
    height: "30%",
    backgroundColor: '#0d2130',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    margin: 10,
    width: "40%",
    height: "60%",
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
  flexButton:{
    display: 'flex',
    flexDirection: 'row',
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
  },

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
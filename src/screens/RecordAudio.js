import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TouchableHighlight, Alert, Image } from 'react-native';
import { Audio } from 'expo-av';
import { useNavigation } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import * as FileSystem from 'expo-file-system';
import axios from "axios"
const wav_file = '../../assets/blah.wav'

//How to work this borken page:
//Press the record button to record and press it again to stop
//once you hear yourself, press the "transcribe" button to create the transcription url
//press continue to attempt to get the transcript 
//i was too lazy to create new buttons, sorry


// const assembly = axios.create({
//   baseURL: "https://api.assemblyai.com/v2",
//   headers: {
//     authorization: "79852280301a4f02bc77f875335fd573",
//     "content-type": "application/json",
//     "transfer-encoding": "chunked",
//   },
// })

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

const RecordAudio = ({ navigation }) => {
  const [loaded] = useFonts({
    'LeagueSpartan-Regular': require('../../assets/fonts/LeagueSpartan-Regular.ttf'),
    'LeagueSpartan-Medium': require('../../assets/fonts/LeagueSpartan-Medium.ttf'),
  });

  const [recording, setRecording] = useState(null);
    //const [isFetching, setIsFetching] = useState(false);
    //recordingStatus
    const [isRecording, setIsRecording] = useState(false);
    const [audioPermission, setAudioPermission] = useState(null);
    //const [query, setQuery] = useState('');
    const [transcriptID, setTranscriptID] = useState("")
    const [transcriptData, setTranscriptData] = useState("")
    const [transcript, setTranscript] = useState("")
    const [formData, setFormData] = useState(null);
    const [uploadURL, setUploadURL] = useState("")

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
        //what is recording?
        if (recording) {
          stopRecording();
        }
      };
    }, []);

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
  

//fix
  async function stopRecording() {
    try {
      if (isRecording == true){
        console.log("stopped recording")
        await recording.stopAndUnloadAsync();
        const recordingUri = recording.getURI();

        // this is for playing back the audio, maybe use for testing purposes 
        // Create a file name for the recording
        const fileName = `recording-${Date.now()}.wav`;

        // Move the recording to the new directory with the new file name
        // await FileSystem.makeDirectoryAsync(FileSystem.documentDirectory + 'recordings/', { intermediates: true });
        // await FileSystem.moveAsync({
        //   from: recordingUri,
        //   to: FileSystem.documentDirectory + 'recordings/' + `${fileName}`
        // });

        // // This is for simply playing the sound back
        // const playbackObject = new Audio.Sound();
        // await playbackObject.loadAsync({ uri: FileSystem.documentDirectory + 'recordings/' + `${fileName}` });
        // await playbackObject.playAsync();
        // setRecording(null);
        // setIsRecording(false);
        // const stringData = 'Hello, server!';
        // const response = await axios.post('http://35.40.101.108:3005/upload', { text: stringData });
        // console.log('Server response:', response.data);

        const { uri } = await FileSystem.getInfoAsync(recording.getURI())
        const newFormData = new FormData();
        newFormData.append('file', {
          uri,
          // as different audio types are used for android and ios - we should handle it
          type: Platform.OS === 'ios' ? 'audio/x-wav' : 'audio/m4a',
          name: Platform.OS === 'ios' ? `${Date.now()}.wav` :`${Date.now()}.m4a`,
        })
        const { data } = await axios.post('http://35.40.101.108:3005/upload', newFormData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        })
        .then(response => {
          console.log('Success:', response.data);
      })
      .catch(error => {
          console.error('Error:', error);
      });
        //this.setState({ transcript: data.transcript })
      }
    }
    catch (error) {
      console.log('There was an error reading file', error)
    }
  }

  async function handleRecordButtonPress() {
    if (recording) {
      const audioUri = await stopRecording(recording);
      if (audioUri) {
        console.log('Saved audio file to', savedUri);
      }
    } else {
      await startRecording();
    }
  }

//   useEffect(() => {
//     if (formData) {
//       assembly
//         .post("/upload", formData, {
//           headers: {
//             "Content-Type": "multipart/form-data",
//           },
//           transformRequest: (data) => {
//             // !!! override data to return formData
//             // since axios converts that to string
//             return data;
//         },
//         })
//         .then((res) => setUploadURL(res.data.upload_url))
//         .catch((err) => console.error(err));
//     }
//   }, [formData]);
//   if(formData){
//     console.log(formData.getParts())
// }
  //console.log(uploadURL)

  
  // const submitTranscriptionHandler = () => {
  //   assembly
  //     .post("/transcript", {
  //       audio_url: uploadURL,
  //     })
  //     .then((res) => {
  //       setTranscriptID(res.data.id)
  //     })
  //     .catch((err) => console.error(err))
  // }
  // const checkStatusHandler = async () => {
  //   try {
  //     await assembly.get(`/transcript/${transcriptID}`).then((res) => {
  //       setTranscriptData(res.data)
	// 	setTranscript(transcriptData.text)
  //     })
  //   } catch (err) {
  //     console.error(err)
  //   }
  // }

  console.log(transcriptData)

	console.log(transcriptID)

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
        <TouchableHighlight onPress={() => navigation.navigate("topics_screen")} style={viewStyles.button}>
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
        <TouchableHighlight oonPress={() => navigation.navigate("transcript_screen")} style={viewStyles.transcriptButton}>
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
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TouchableHighlight, Alert, Image } from 'react-native';
import { Audio } from 'expo-av';
import { useNavigation } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import * as FileSystem from 'expo-file-system';
import axios from "axios"

const images = {
  default: require('../../assets/myAphasia.png'),
  recording: require('../../assets/recording-animation.gif'),
  loading: require('../../assets/loading.gif')
};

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

const RecordAudio = ({ route, navigation }) => {
  

  const [loaded] = useFonts({
    'LeagueSpartan-Regular': require('../../assets/fonts/LeagueSpartan-Regular.ttf'),
    'LeagueSpartan-Medium': require('../../assets/fonts/LeagueSpartan-Medium.ttf'),
  });

  const [recording, setRecording] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [audioPermission, setAudioPermission] = useState(null);
  const [uri, setURI] = useState("")
  const [transcriptText, setTranscriptText] = useState("");
  const [imgSource, setImgSource] = useState('default');
  const [headerText, setHeaderText] = useState('Press \'Record\' to let me listen!')
  const [threadID, setThreadID] = useState(null);

  const incomingInfo = route.params;
  // if (incomingInfo && incomingInfo.length !== 0) {
  //   console.log("theres a transcript")
  //   console.log(incomingInfo)
  //   let trans = incomingInfo['transcript']; 
  //   if (trans) {
  //     setTranscriptText(trans);
  //     console.log("transcript text" + transcriptText)
  //   }
  // }
  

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

      
      if (incomingInfo && incomingInfo.length !== 0) {
        console.log("theres a transcript")
        console.log(incomingInfo)
        let trans = incomingInfo['transcript']; 
        if (trans) {
          setTranscriptText(trans);
          console.log("transcript text" + transcriptText)
        }
      }
    }, []);

    useEffect(() => {
      // Check for transcript in incomingInfo
      if (incomingInfo && incomingInfo.length !== 0) {
        console.log("There's a transcript");
        console.log(incomingInfo);
        const trans = incomingInfo['transcript'];
        if (trans) {
          setTranscriptText(trans);
          console.log("Transcript text: " + trans);
        }
      }
    }, [incomingInfo]);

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
        setImgSource('recording');

        axios.get("https://us-central1-aphasia-app-405622.cloudfunctions.net/setup")
          .then(function (response) {
            setThreadID(response.data);
          })
          .catch(function (error) {
            console.error(error);
          });
      } catch (error) {
          console.log(error);
          stopRecording();
      }

  }

//fix
async function stopRecording() {
  try {
    if (isRecording) {
      console.log("stopped recording");

      // Stop and unload recording
      await recording.stopAndUnloadAsync();
      const newURI = recording.getURI()
      setURI(newURI);
      const playbackObject = new Audio.Sound();
      await playbackObject.loadAsync({uri: newURI});
      await playbackObject.playAsync();
      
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
      setHeaderText('Transcribing the conversation...')
      setImgSource('loading')
      console.log("uploading")
      const response = await axios.post('http://172.16.124.21:3005/upload', newFormData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setHeaderText('Transcription done! Thanks for waiting!')
      setImgSource('default');
      console.log('Success:', response.data);
      setTranscriptText(response.data.transcript);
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
      setHeaderText('Hang tight, I\'m listening in!')
    }
  }

  const navigateToTranscriptScreen = () => {
    if (transcriptText) {
      navigation.navigate("transcript_screen", { transcriptText });
      setTranscriptText("")
    } else {
      // Handle the case when transcriptID is not available yet
      console.warn("Transcript text is not available yet.");
    }
  }
  const navigateToTopicsScreen = () => {
    if (transcriptText) {
      navigation.navigate("loading_screen")
      axios.get("https://us-central1-aphasia-app-405622.cloudfunctions.net/get_topics_v02", {
        params: {
          threadID: threadID["threadID"],
          profile: '{"favorite season": "autumn", "favorite books/authors": "jane austen", "favorite food": "sushi", "occupation": "fashion marketing", "hobby": "art exhibitions", "sport": "tennis", "music": "classical, jazz", "movie genre": "drama, romance", "pets": "french bulldog", "skills": "multilingual, fashion savvy", "favorite holiday": "new year\'s eve", "vehicle": "luxury car", "exercise": "barre classes", "restaurant": "french bistro", "shoe": "designer heels", "game": "board games", "sports team": "not into teams", "politics": "education, culture", "month": "october", "siblings": "one brother", "state": "new york"}',
          //transcription: "How did you feel about the wine that we brought to Thanksgiving? It was really good. A lot of people liked it, but my puppy said it was too bitter. Really? I didn't think it was bitter at all. I thought it was kind of sweet. Yeah, your puppy's crazy. He was the one eating the dry ass turkey straight out of the little thing. He's like, oh, these are so good. I'm sitting there choking down my third piece, trying to be polite. No, that's because he drenches it in gravy. That would make sense. See, it was like, I don't know, it powderized in my mouth. You know what I mean? That's how it is every year. That's why I don't eat her a lot. Did you see? I didn't even eat all of her turkey. No, I saw that. I ate one piece to be nice and left it at that dude, I saw a video on TikTok of somebody cutting into a turkey and it was literally, like, spilling juice out. Yeah. And I'm like that shit. Looks fire. Yeah, I want a piece of that. But unfortunately, I've only had dry ass, pussy ass turkey my whole life. I think it's because people always want to make these big turkeys, and the bigger the turkey is, the harder it is to cook it properly. I don't think that's why. I think it's because they don't season it properly. They don't dress the turkey properly. A lot of people nowadays, people who are in our generation, when they make turkey, they have, like a nice garlic butter mixture thing that they make, and it's like a fucking bunch of butter. And they shove it under the skin, they shove it in the turkey all in there, and it's a lot of butter. It looks like you're going to get diabetes after you eat that turkey. Good. It's Thanksgiving. It should be it."
          //transcription: "Their early work was a little too new wave for my taste. But when Sports came out in '83, I think they really came into their own, commercially and artistically. The whole album has a clear, crisp sound, and a new sheen of consummate professionalism that really gives the songs a big boost. He's been compared to Elvis Costello, but I think Huey has a far more bitter, cynical sense of humor. In '87, Huey released this; Fore!, their most accomplished album. I think their undisputed masterpiece is Hip To Be Square. A song so catchy, most people probably don't listen to the lyrics. But they should, because it's not just about the pleasures of conformity and the importance of trends. It's also a personal statement about the band itself."
          transcription: transcriptText
        }
      })
      .then(function (response) {
        // Handle the response data here
        const topics = response.data;

        axios.get("https://us-central1-aphasia-app-405622.cloudfunctions.net/get_general_topic", {
          params: {
            threadID: threadID["threadID"],
            //transcription: "How did you feel about the wine that we brought to Thanksgiving? It was really good. A lot of people liked it, but my puppy said it was too bitter. Really? I didn't think it was bitter at all. I thought it was kind of sweet. Yeah, your puppy's crazy. He was the one eating the dry ass turkey straight out of the little thing. He's like, oh, these are so good. I'm sitting there choking down my third piece, trying to be polite. No, that's because he drenches it in gravy. That would make sense. See, it was like, I don't know, it powderized in my mouth. You know what I mean? That's how it is every year. That's why I don't eat her a lot. Did you see? I didn't even eat all of her turkey. No, I saw that. I ate one piece to be nice and left it at that dude, I saw a video on TikTok of somebody cutting into a turkey and it was literally, like, spilling juice out. Yeah. And I'm like that shit. Looks fire. Yeah, I want a piece of that. But unfortunately, I've only had dry ass, pussy ass turkey my whole life. I think it's because people always want to make these big turkeys, and the bigger the turkey is, the harder it is to cook it properly. I don't think that's why. I think it's because they don't season it properly. They don't dress the turkey properly. A lot of people nowadays, people who are in our generation, when they make turkey, they have, like a nice garlic butter mixture thing that they make, and it's like a fucking bunch of butter. And they shove it under the skin, they shove it in the turkey all in there, and it's a lot of butter. It looks like you're going to get diabetes after you eat that turkey. Good. It's Thanksgiving. It should be it.",
            //transcription: "Their early work was a little too new wave for my taste. But when Sports came out in '83, I think they really came into their own, commercially and artistically. The whole album has a clear, crisp sound, and a new sheen of consummate professionalism that really gives the songs a big boost. He's been compared to Elvis Costello, but I think Huey has a far more bitter, cynical sense of humor. In '87, Huey released this; Fore!, their most accomplished album. I think their undisputed masterpiece is Hip To Be Square. A song so catchy, most people probably don't listen to the lyrics. But they should, because it's not just about the pleasures of conformity and the importance of trends. It's also a personal statement about the band itself."
            transcription: transcriptText
          }
        })
        .then(function (response) {
          navigation.replace("topics_screen", { threadID: threadID["threadID"], topics: topics, mainTopic: response.data, startConvo: false });
        setTranscriptText("")
        })
        .catch(function (error) {
          // Handle errors here
        console.error(error);
        });
      })
      .catch(function (error) {
        // Handle errors here
        console.error(error);
      });
    } else {
      // Handle the case when transcriptID is not available yet
      console.warn("Transcript text is not available yet.");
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
        <Text style={textStyles.headerName}>{headerText}</Text>
      </View>
      <View style={viewStyles.mainContent}>
        <Image id="recording_image" style={viewStyles.image} source={images[imgSource]} />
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
    fontSize: 35,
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
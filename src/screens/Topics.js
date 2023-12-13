import React, { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, TouchableOpacity, TouchableHighlight, Dimensions, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import axios from "axios";

const Topics = ({ route, navigation }) => {
  const [loaded] = useFonts({
    'LeagueSpartan-Regular': require('../../assets/fonts/LeagueSpartan-Regular.ttf'),
    'LeagueSpartan-Medium': require('../../assets/fonts/LeagueSpartan-Medium.ttf'),
  });

  const incomingInfo = route.params;
  const threadID = incomingInfo.threadID;
  const topics = incomingInfo.topics;
  const mainTopic = incomingInfo.mainTopic;
  const startConvo = incomingInfo.startConvo;

  const [mod, setMod] = useState(0);
  

  console.log(threadID);
  console.log(topics);
  console.log(mainTopic);

  if (!loaded) {
    return null;
  }

  var topicNum = Object.keys(topics).length;
  var refresh = topicNum < 6 ? 'Refresh Unavailable' : 'Refresh Options'

  function RenderTopicButton(props) {
    if(props.topicNum >= props.count) {
      return (
        <TouchableOpacity style={components.topicButton}onPress={() => navigateToOpinionsScreen(props.count)} >
          <Text style={textStyles.buttonText}>{topics["topic" + props.count]}</Text>
        </TouchableOpacity>
      );
    }
  }

  function handleRefresh() {
    console.log(mod)
    if(mod + 6 > topicNum - 1) {
      setMod(0)
    }
    else {
      setMod(mod + 6)
    }
  }

  const navigateToOpinionsScreen = (count) => {
    console.log("topic" + count);
    navigation.navigate("loading_screen")
      axios.get("https://us-central1-aphasia-app-405622.cloudfunctions.net/get_subtopics_v02", {
        params: {
          threadID: threadID,
          topic: topics["topic"+ count]
        }
      })
      .then(function (response) {
        // Handle the response data here
        console.log(response.data)
        navigation.replace("opinions_screen", { threadID: threadID, opinions: response.data, topic: topics["topic"+ count] });
        // setTranscriptText("")
      })
      .catch(function (error) {
        // Handle errors here
        console.error(error);
      });
  }

  return (
    <View style={containers.container}>
      <View style={components.topBar}></View>
      <Image style={cornerLogo.cornerLogo} source={require('../../assets/myAphasia.png')} />
      <View style={containers.backBar}>
        <TouchableHighlight onPress={() => navigation.goBack()} style={components.backButton}>
          <Text style={textStyles.backText}>Back</Text>
        </TouchableHighlight>
      </View>
      <View style={containers.header}>
        <Text style={textStyles.headerText}>Hey! It sounds like the conversation was about:</Text>
        <Text style={textStyles.headerText}>{startConvo ? mainTopic : mainTopic["topic"]}</Text>
      </View>
      <View style={containers.content}>
        <View style={containers.gridRow}>
          <View style={containers.gridColumn}>
            <RenderTopicButton topicNum={topicNum} count={1 + mod}/>
          </View>
          <View style={containers.gridColumn}>
            <RenderTopicButton topicNum={topicNum} count={2 + mod}/>
          </View>
        </View>
        <View style={containers.gridRow}>
          <View style={containers.gridColumn}>
            <RenderTopicButton topicNum={topicNum} count={3 + mod}/>
          </View>
          <View style={containers.gridColumn}>
            <RenderTopicButton topicNum={topicNum} count={4 + mod}/>
          </View>
        </View>
        <View style={containers.gridRow}>
          <View style={containers.gridColumn}>
            <RenderTopicButton topicNum={topicNum} count={5 + mod}/>
          </View>
          <View style={containers.gridColumn}>
            <RenderTopicButton topicNum={topicNum} count={6 + mod}/>
          </View>
        </View>
      </View>
      <View style={containers.finalButton}>
        <TouchableOpacity style={components.refreshButton}>
          <Text style={textStyles.buttonText} onPress={() => handleRefresh()}>{refresh}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const cornerLogo = StyleSheet.create({
  cornerLogo: {
    position: 'absolute',
    width: "30%",
    height: "10%",
    top: "4%",
    right: "0%",
  }
});

const containers = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#235880',
    alignItems: 'center',
  },
  backBar: {
    //backgroundColor: '#ffffff',
    marginTop: "16%",
    flex: 1,
    width: "100%",
    justifyContent: "center",
  },
  header: {
    flex: 2,
    width: '90%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gridRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  gridColumn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  finalButton: {
    flex: 2,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

const components = StyleSheet.create({
  topBar: {
    backgroundColor: '#091620',
    height: '7%',
    position: 'absolute',
    width: '100%',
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
  topicButton: {
    width: '90%',
    height: '70%',
    backgroundColor: '#0d2130',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  refreshButton: {
    width: '95%',
    height: '40%',
    backgroundColor: '#0d2130',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

const textStyles = StyleSheet.create({
  headerText: {
    fontSize: 30,
    color: '#FFFFFF',
    fontFamily: 'LeagueSpartan-Medium',
    textAlign: 'center',
  },
  mainText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontFamily: 'LeagueSpartan-Medium',
    marginRight: '30%',
    marginTop: '20%',
    textDecorationLine: 'underline',
  },
  buttonText: {
    fontSize: 18,
    color: '#F4F1DE',
    fontFamily: 'LeagueSpartan-Medium',
    textAlign: 'center',
    marginHorizontal: '10%',
  },
  backText: {
    fontFamily: 'LeagueSpartan-Medium',
    textAlign: "center",
    color: '#F4F1DE',
    fontSize: 24,
  }
});

export default Topics;
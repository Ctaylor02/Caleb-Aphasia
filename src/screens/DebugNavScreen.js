import { StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Button } from 'react-native';
import { useFonts } from 'expo-font';

const DebugNavScreen = ({ navigation }) => {
  const [loaded] = useFonts({
    'LeagueSpartan-Regular': require('../../assets/fonts/LeagueSpartan-Regular.ttf'),
    'LeagueSpartan-Medium': require('../../assets/fonts/LeagueSpartan-Medium.ttf'),
  });
  if(!loaded) {
    return null;
  }
  return (
    <View style={viewStyles.container}>
      <View style={viewStyles.content}>
        <Text style={textStyles.title}>Nav Screen</Text>
        <View style={components.buffer}>
          <Button title="To Welcome" style={components.button} onPress={() => navigation.navigate("welcome_screen")} />
        </View>
        <View style={components.buffer}>
          <Button title="To Login" style={components.button} onPress={() => navigation.navigate("login_screen")} />
        </View>
        <View style={components.buffer}>
          <Button title="To Signup" style={components.button} onPress={() => navigation.navigate("signup_screen")} />
        </View>
        <View style={components.buffer}>
          <Button title="To Main" style={components.button} onPress={() => navigation.navigate("main_screen")} />
        </View>
        <View style={components.buffer}>
          <Button title="To Location Permission" style={components.button} onPress={() => navigation.navigate("locationperm_screen")} />
        </View>
        <View style={components.buffer}>
          <Button title="To Topics" style={components.button} onPress={() => navigation.navigate("topics_screen")} />
        </View>
        <View style={components.buffer}>
          <Button title="To Record Audio" style={components.button} onPress={() => navigation.navigate("recordaudio_screen")} />
        </View>
        <View style={components.buffer}>
          <Button title="To Prompts" style={components.button} onPress={() => navigation.navigate("prompts_screen")} />
        </View>
        <View style={components.buffer}>
          <Button title="To Transcript" style={components.button} onPress={() => navigation.navigate("transcript_screen")} />
        </View>
        <View style={components.buffer}>
          <Button title="To Opinions" style={components.button} onPress={() => navigation.navigate("opinions_screen")} />
        </View>
        <View style={components.buffer}>
          <Button title="To User Settings" style={components.button} onPress={() => navigation.navigate("usersett_screen")} />
        </View>
        <View style={components.buffer}>
          <Button title="To Questions" style={components.button} onPress={() => navigation.navigate("questions_screen")} />
        </View>
        <StatusBar style="auto" />
      </View>
      </View>
  );
}

const viewStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D1F2D',
    alignItems: 'center',
  },

  content: {
    top: '7%',
    justifyContent: 'top',
  }
});

const textStyles = StyleSheet.create({
  title: {
    color: '#F4F1DE',
    fontSize: 60,
    fontFamily: 'LeagueSpartan-Medium',
    position: 'relative',
    //top: '0%',
  }
});

const components = StyleSheet.create({
  button: {
    margin: 50,
  },
  buffer: {
    margin: 10,
  },
});

export default DebugNavScreen;
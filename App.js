import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, Pressable } from 'react-native';

export default function App() {
  return (
    <View style={viewStyles.container}>
      <View style={viewStyles.topBar}>

      </View>
      <View style={viewStyles.content}>
        <Text style={textStyles.title}>myPrompt</Text>
        <Text style={textStyles.textStyle}>An SLP, right in your pocket</Text>
        <ScrollView style={viewStyles.scrollPanelStyle}>
          <View style={componentStyles.buttonContainer} contentContainerStyle={{flexGrow: 1}}>
            <Pressable style={componentStyles.buttonStyle}>
              <Text style={textStyles.textStyle}>Button 1</Text>
            </Pressable>
          </View>

          <View style={componentStyles.buttonContainer}>
            <Pressable style={componentStyles.buttonStyle}>
              <Text style={textStyles.textStyle}>Button 1</Text>
            </Pressable>
          </View>

          <View style={componentStyles.buttonContainer}>
            <Pressable style={componentStyles.buttonStyle}>
              <Text style={textStyles.textStyle}>Button 1</Text>
            </Pressable>
          </View>

          <View style={componentStyles.buttonContainer}>
            <Pressable style={componentStyles.buttonStyle}>
              <Text style={textStyles.textStyle}>Button 1</Text>
            </Pressable>
          </View>

          <View style={componentStyles.buttonContainer}>
            <Pressable style={componentStyles.buttonStyle}>
              <Text style={textStyles.textStyle}>Button 1</Text>
            </Pressable>
          </View>

          <View style={componentStyles.buttonContainer}>
            <Pressable style={componentStyles.buttonStyle}>
              <Text style={textStyles.textStyle}>Button 1</Text>
            </Pressable>
          </View>

          <View style={componentStyles.buttonContainer}>
            <Pressable style={componentStyles.buttonStyle}>
              <Text style={textStyles.textStyle}>Button 1</Text>
            </Pressable>
          </View>
        </ScrollView>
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

  topBar: {
    backgroundColor: '#091620',
    height: '7%',
    position: 'absolute',
    width: '100%',
    top: 0,
  },

  content: {
    top: '7%',
    width: '100%',
    justifyContent: 'top',
    alignItems: 'center',
  },

  scrollPanelStyle: {
    backgroundColor: "#235880",
    borderWidth: 10,
    borderRadius: 10,
    padding: 15,
    width: '90%',
    maxHeight: '70%',
    margin: 20,
  }
});

const textStyles = StyleSheet.create({
  title: {
    color: '#F4F1DE',
    fontSize: 60,
    fontFamily: 'sans-serif',
    textAlign: 'center',
    position: 'relative',
    //left: '2%',
    margin: '1%',
  },

  textStyle: {

    fontSize: 20,
    position: 'relative',
    textAlign: 'center',
    color: '#F4F1DE',
    //left: '2%',
    paddingTop: 20,
    margin: '1.5%',
  }
});

const componentStyles = StyleSheet.create({
  buttonContainer: {
    marginBottom: 10,
  },

  buttonStyle: {
    borderWidth: 2,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0D1F2D',
    width: '100%',
    height: 100,
    
  },
});


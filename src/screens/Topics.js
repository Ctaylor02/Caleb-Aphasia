import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, TouchableOpacity,TouchableHighlight, Dimensions,Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFonts } from 'expo-font';

const Topics = ({ navigation }) => {
  const [loaded] = useFonts({
    'LeagueSpartan-Regular': require('../../assets/fonts/LeagueSpartan-Regular.ttf'),
    'LeagueSpartan-Medium': require('../../assets/fonts/LeagueSpartan-Medium.ttf'),
  });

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
      marginBottom: '10%'
    },
    rowContainer: {
      flexDirection: 'row', // Display rows next to each other
      alignItems: 'center',
      justifyContent: 'space-between', // Use 'space-between' to evenly distribute elements
      paddingHorizontal: '5%', // Add horizontal padding for spacing
    },
    row1: {
      flex: 1, // Occupy half of the row
      alignItems: 'center',
      justifyContent: 'center',
    },
    row2: {
      flex: 1, // Occupy half of the row
      alignItems: 'center',
      justifyContent: 'center',
    },
    button: {
      fontFamily: 'LeagueSpartan-Medium',
      fontSize: 12,
      margin: '10%',
      width: screenWidth * .35,
      height: screenHeight * .06,
      backgroundColor: '#0d2130',
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center',
    },
    button2: {
      fontFamily: 'LeagueSpartan-Medium',
      fontSize: 12,
      margin: '10%',
      width: screenWidth * .35,
      height: screenHeight * .06,
      backgroundColor: '#0d2130',
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: '40%'
    },
    button3: {
      fontFamily: 'LeagueSpartan-Medium',
      fontSize: 12,
      margin: '10%',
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
        <Text style={textStyles.headerText}>It seems like you want to talk about</Text>
        <Text style={textStyles.headerText}>*this text will not be hardcoded*</Text>
      </View>
      <View style={styles.content}>
        <View style={styles.rowContainer}>
          <View style={styles.row1}>
            <Text style={textStyles.mainText}>Topic 1</Text>
            <TouchableOpacity style={styles.button}onPress={() => navigation.navigate("opinions_screen")} >
              <Text style={textStyles.buttonText}>Option 1</Text>
            </TouchableOpacity>
            <Text style={textStyles.mainText}>Topic 2</Text>
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("opinions_screen")}>
              <Text style={textStyles.buttonText}>Option 2</Text>
            </TouchableOpacity>
            <Text style={textStyles.mainText}>Topic 3</Text>
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("opinions_screen")}>
              <Text style={textStyles.buttonText}>Option 3</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.row2}>
            <TouchableOpacity style={styles.button2} onPress={() => navigation.navigate("opinions_screen")}>
              <Text style={textStyles.buttonText }>Option 4</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.button2} onPress={() => navigation.navigate("opinions_screen")}>
              <Text style={textStyles.buttonText}>Option 5</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.button2}onPress={() => navigation.navigate("opinions_screen")}>
              <Text style={textStyles.buttonText}>Option 6</Text>
            </TouchableOpacity>
          </View>
        </View>
        <TouchableOpacity style={styles.button3}>
              <Text style={textStyles.buttonText}>Refresh Options</Text>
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
  mainText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontFamily: 'LeagueSpartan-Medium',
    marginRight: '30%',
    marginTop: '20%',
    textDecorationLine: 'underline',
  },
  buttonText: {
    fontSize: 16,
    color: '#F4F1DE',
    fontFamily: 'LeagueSpartan-Medium',
  },
  backText: {
    fontFamily: 'LeagueSpartan-Medium',
    textAlign: "center",
    color: '#F4F1DE',
    fontSize: 24,
  }
});

export default Topics;
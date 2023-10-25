import React from 'react';

import { View, Text, StyleSheet, TouchableOpacity, TouchableHighlight, Alert, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFonts } from 'expo-font';

const LocationPerm = ({ navigation }) => {
    const [loaded] = useFonts({
        'LeagueSpartan-Regular': require('../../assets/fonts/LeagueSpartan-Regular.ttf'),
        'LeagueSpartan-Medium': require('../../assets/fonts/LeagueSpartan-Medium.ttf'),
      });
      if(!loaded) {
        return null;
      }
    return (
        <View style={viewStyles.container}>
            <View style={viewStyles.topBar}>
                { /*    <Image source={require('.')} />*/}
            </View>
            <Image style={cornerLogo.cornerLogo} source={require('../../assets/myAphasia.png')} />
            <View style={viewStyles.headerContent}>
                <Text style={textStyles.headerName}>Would you like to turn your location services on so I can assist you more accurately?</Text>
            </View>
            <View style={viewStyles.buttonContent}>
                <TouchableHighlight /*onPress={() => navigation.navigate("login_screen")}*/ style={viewStyles.button}>
                    <View>
                        <Text style={textStyles.buttonText}>Yes!</Text>
                    </View>
                </TouchableHighlight>
                <TouchableHighlight /*onPress={() => navigation.navigate("login_screen")}*/ style={viewStyles.button}>
                    <View>
                        <Text style={textStyles.buttonText}>No, thank you!</Text>
                    </View>
                </TouchableHighlight>
            </View>
            <View style={viewStyles.backButtonContent}>
                <TouchableHighlight onPress={() => navigation.goBack()} style={viewStyles.backButton}>
                    <View>
                        <Text style={textStyles.buttonText}>Back</Text>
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
        flex: 4,
        top: '12%',
        justifyContent: 'top',
    },

    backButtonContent: {
        flex: 2,
        width: "90%",
        alignItems: "center",
    },

    buttonContent: {
        flex: 4,
        flexDirection: "row",
        width: "90%",
        justifyContent: "center",
        alignItems: "center",
    },

    button: {
        margin: 10,
        width: "48%",
        height: "70%",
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

export default LocationPerm;
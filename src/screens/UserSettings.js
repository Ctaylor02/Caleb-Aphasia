import React from 'react';

import { View, Text, StyleSheet, TouchableOpacity, TouchableHighlight, Alert, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { getAuth } from "firebase/auth";

const UserSettings = ({ navigation }) => {
    const [loaded] = useFonts({
        'LeagueSpartan-Regular': require('../../assets/fonts/LeagueSpartan-Regular.ttf'),
        'LeagueSpartan-Medium': require('../../assets/fonts/LeagueSpartan-Medium.ttf'),
    });
    if (!loaded) {
        return null;
    }
    const auth = getAuth();
    const logout = () => {
        auth
        .signOut()
        .then(response => {
            Alert.alert('User Signed Out');
            console.log('User signed out');
            navigation.navigate('welcome_screen');
        })
        .catch(error => {
            console.log('error: ', error);
            Alert.alert('Not able to logout');
        })
    }
    return (
        <View style={viewStyles.container}>
            <View style={viewStyles.topBar}>
            </View>
            <View style={viewStyles.backBar}>
                <TouchableHighlight onPress={() => navigation.goBack()} style={viewStyles.backButton}>
                    <View>
                        <Text style={textStyles.backText}>Back</Text>
                    </View>
                </TouchableHighlight>
            </View>
            <Image style={cornerLogo.cornerLogo} source={require('../../assets/myAphasia.png')} />
            <View style={viewStyles.headerContent}>
                <Text style={textStyles.headerName}>User Settings</Text>
            </View>
            <TouchableOpacity style={[viewStyles.loginButton, { backgroundColor: '#0d2130', height: 75, width: 200 }]} onPress={logout}>
              <Text style={textStyles.loginButtonText}>Log Out!</Text>
            </TouchableOpacity>
            <View style={viewStyles.mainContent}>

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
        flex: 1,
        justifyContent: 'top',
        width: "100%"
    },

    mainContent: {
        flex: 6,
        width: "100%",
        justifyContent: "center",
        alignItems: "center",
    },


    button: {
        margin: 20,
        width: "90%",
        height: "20%",
        backgroundColor: '#0d2130',
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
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
    backBar: {
        //backgroundColor: '#ffffff',
        marginTop: "16%",
        flex: 1,
        width: "100%",
        justifyContent: "center",
    },
    loginButton: {
        backgroundColor: '#0d2130',
        borderRadius: 5,
        alignItems: 'center',
        justifyContent: 'center',
      },
});

const textStyles = StyleSheet.create({
    headerName: {
        color: '#F4F1DE',
        fontSize: 40,
        marginTop: "5%",
        textAlign: "center",
        fontFamily: 'LeagueSpartan-Medium',
        position: 'relative',
        //top: '0%',
    },

    headerSubtitle: {
        color: '#F4F1DE',
        fontSize: 40,
        //marginTop: "5%",
        textAlign: "center",
        fontFamily: 'LeagueSpartan-Medium',
        position: 'relative',
        //top: '0%',
    },

    buttonText: {
        fontFamily: 'LeagueSpartan-Medium',
        fontSize: 32,
        textAlign: "center",
        color: '#F4F1DE',
        // fontFamily: 'Verdana',
    },
    backText: {
        fontFamily: 'LeagueSpartan-Medium',
        textAlign: "center",
        color: '#F4F1DE',
        fontSize: 24,
    },
    loginButtonText: {
        fontFamily: 'LeagueSpartan-Medium',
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

export default UserSettings;
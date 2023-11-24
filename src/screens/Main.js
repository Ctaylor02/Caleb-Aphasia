import React, { useEffect, useState } from 'react';

import { View, Text, StyleSheet, TouchableOpacity, TouchableHighlight, Alert, Image, BackHandler } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { getAuth, onAuthStateChanged } from 'firebase/auth';
import { ref, get } from 'firebase/database';
import { db } from '../../config/firebase';

const Main = ({ navigation }) => {
    const [loaded] = useFonts({
        'LeagueSpartan-Regular': require('../../assets/fonts/LeagueSpartan-Regular.ttf'),
        'LeagueSpartan-Medium': require('../../assets/fonts/LeagueSpartan-Medium.ttf'),

    });

    const auth = getAuth();
    const [user, setUser] = useState(null);

    useEffect(() =>{
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            console.log('Auth State Changed. New User:', user);
            if (user){
                fetchUserData(user.uid);
            }
            else{
                setUser(null)
                console.log('Not Working')
            }
        });

        return () => {
            unsubscribe();
        };
    }, []);

    const fetchUserData = async (uid)=> {
        const userRef = ref(db, `users/${uid}`);
        const snapshot =  await get(userRef);
        const userData = snapshot.val();

        console.log('Fetched User Data:', userData);

        if(userData && 'fName' in userData && 'lName' in userData){
            setUser(userData);
        } else{
            setUser(null);
            console.log('not user');
        }
    }
    console.log('Current User State:', user);

    if (!loaded) {
        return null;
    }

    return (
        <View style={viewStyles.container}>
            <View style={viewStyles.topBar}>
                { /*    <Image source={require('.')} />*/}
            </View>
            <View style={viewStyles.backBar}>
                <TouchableHighlight onPress={() => navigation.navigate("usersett_screen")} style={viewStyles.backButton}>
                    <View>
                        <Image style={viewStyles.cogwheel} source={require('../../assets/cogwheel.png')} />
                    </View>
                </TouchableHighlight>
            </View>
            <Image style={cornerLogo.cornerLogo} source={require('../../assets/myAphasia.png')} />
            <View style={viewStyles.headerContent}>
                <Text style={textStyles.headerName}>{`Hello, ${user?.fName}!`}</Text>
                <Text style={textStyles.headerSubtitle}>How can I assist you today?</Text>
            </View>
            <View style={viewStyles.buttonContent}>
                <TouchableHighlight onPress={() => navigation.navigate("recordaudio_screen")} style={viewStyles.button}>
                    <View>
                        <Text style={textStyles.buttonText}>Start Conversation</Text>
                    </View>
                </TouchableHighlight>
                <View style={{ flexDirection: 'row', alignItems: 'center', bottom: 2, marginLeft: 20, marginRight: 20 }}>
                    <View style={{ flex: 1, height: 2, backgroundColor: 'white' }} />
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 20, marginRight: 20 }}>
                    <View style={{ flex: 1, height: 2, backgroundColor: 'white' }} />
                </View>
                <TouchableHighlight onPress={() => navigation.navigate("recordaudio_screen")} style={viewStyles.button}>
                    <View>
                        <Text style={textStyles.buttonText}>Join Conversation</Text>
                    </View>
                </TouchableHighlight>
                <View style={{ flexDirection: 'row', alignItems: 'center', bottom: 2, marginLeft: 20, marginRight: 20 }}>
                    <View style={{ flex: 1, height: 2, backgroundColor: 'white' }} />
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 20, marginRight: 20 }}>
                    <View style={{ flex: 1, height: 2, backgroundColor: 'white' }} />
                </View>
                <TouchableHighlight onPress={() => navigation.navigate("locationperm_screen")} style={viewStyles.button}>
                    <View>
                        <Text style={textStyles.buttonText}>Location</Text>
                        <Text style={textStyles.buttonText}>Permissions</Text>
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
        flex: 2,
        top: '14%',
        justifyContent: 'top',
    },

    buttonContent: {
        flex: 4,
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
        width: 60,
        height: 60,
        backgroundColor: '#0d2130',
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
      },
      backBar: {
        //backgroundColor: '#ffffff',
        position: 'absolute',
        marginTop: "14%",
        left: 0,
        width: "65%",
        height: "20%",
      },

      cogwheel: {
        width: 50,
        height: 50,
    }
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
        fontSize: 30,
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

export default Main;
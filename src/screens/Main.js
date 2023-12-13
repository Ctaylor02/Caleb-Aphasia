import React, { useEffect, useState } from 'react';

import { View, Text, StyleSheet, TouchableOpacity, TouchableHighlight, Alert, Image, BackHandler } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { getAuth, onAuthStateChanged } from 'firebase/auth';
import { ref, get } from 'firebase/database';
import { db } from '../../config/firebase';
import axios from "axios";

const Main = ({ navigation }) => {
    const [loaded] = useFonts({
        'LeagueSpartan-Regular': require('../../assets/fonts/LeagueSpartan-Regular.ttf'),
        'LeagueSpartan-Medium': require('../../assets/fonts/LeagueSpartan-Medium.ttf'),

    });

    const auth = getAuth();
    const [user, setUser] = useState(null);
    const [questions, setQuestions] = useState(null);

    useEffect(() =>{
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            //console.log('Auth State Changed. New User:', user);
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

        //console.log('Fetched User Data:', userData);

        if(userData && 'fName' in userData && 'lName' in userData){
            setUser(userData);
        } else{
            setUser(null);
            console.log('not user');
        }

        const quesRef = ref(db, `users/${uid}/questions`);
        const snapshot2 =  await get(quesRef);
        const quesData = snapshot2.val();

        

        const questResponses = {
            "siblings": `${Object.values(quesData)[0].response}`,
            "skills": `${Object.values(quesData)[1].response}`,
            "favorite books/authors": `${Object.values(quesData)[2].response}`,
            "occupation": `${Object.values(quesData)[3].response}`,
            "favorite holiday": `${Object.values(quesData)[4].response}`,
            "game": `${Object.values(quesData)[5].response}`,
            "hobby": `${Object.values(quesData)[6].response}`,
            "month": `${Object.values(quesData)[7].response}`,
            "movie genre": `${Object.values(quesData)[8].response}`,
            "restaurant": `${Object.values(quesData)[9].response}`,
            "favorite season": `${Object.values(quesData)[10].response}`,
            "sport": `${Object.values(quesData)[11].response}`,
            "sports team": `${Object.values(quesData)[12].response}`,
            "favorite food": `${Object.values(quesData)[13].response}`,
            "shoe": `${Object.values(quesData)[14].response}`,
            "politics": `${Object.values(quesData)[15].response}`,
            "exercise": `${Object.values(quesData)[16].response}`,
            "pets": `${Object.values(quesData)[17].response}`,
            "state": `${Object.values(quesData)[18].response}`,
            "music": `${Object.values(quesData)[19].response}`,
            "vehicle": `${Object.values(quesData)[20].response}`,
        };

        console.log(questResponses);

        setQuestions(questResponses);

    }
    //console.log('Current User State:', user);

    if (!loaded) {
        return null;
    }

    const toStartConversation = () => {
        console.log(questions);
        navigation.navigate("loading_screen")
        axios.get("https://us-central1-aphasia-app-405622.cloudfunctions.net/setup")
            .then(function (response) {
                const threadID = response.data
                axios.get("https://us-central1-aphasia-app-405622.cloudfunctions.net/start_convo", {
                    params: {
                        threadID: threadID["threadID"],
                        //profile: '{"favorite season": "autumn", "favorite books/authors": "jane austen", "favorite food": "sushi", "occupation": "fashion marketing", "hobby": "art exhibitions", "sport": "tennis", "music": "classical, jazz", "movie genre": "drama, romance", "pets": "french bulldog", "skills": "multilingual, fashion savvy", "favorite holiday": "new year\'s eve", "vehicle": "luxury car", "exercise": "barre classes", "restaurant": "french bistro", "shoe": "designer heels", "game": "board games", "sports team": "not into teams", "politics": "education, culture", "month": "october", "siblings": "one brother", "state": "new york"}',
                        profile: "\'" + JSON.stringify(questions) + "\'"
                    }
                })
                .then(function (response) {
                    // Handle the response data here
                    const topics = response.data;
                    navigation.replace("topics_screen", { threadID: threadID["threadID"], topics: topics, mainTopic: "Your personal interests", startConvo: true });
                })
                .catch(function (error) {
                    console.error(error);
                })
            })
            .catch(function (error) {
                console.error(error);
            });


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
                <TouchableHighlight onPress={toStartConversation} style={viewStyles.button}>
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
                <TouchableHighlight onPress={() => navigation.navigate("recordaudio_screen", {questions: questions})} style={viewStyles.button}>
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
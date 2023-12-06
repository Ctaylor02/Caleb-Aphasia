import React, { useEffect, useState } from 'react';

import { View, Text, StyleSheet, TouchableOpacity, TouchableHighlight, Alert, Image, BackHandler } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { getAuth, onAuthStateChanged } from 'firebase/auth';
import { ref, get } from 'firebase/database';
import { db } from '../../config/firebase';
import axios from "axios";

const LoadingScreen = ({ navigation }) => {
    const [loaded] = useFonts({
        'LeagueSpartan-Regular': require('../../assets/fonts/LeagueSpartan-Regular.ttf'),
        'LeagueSpartan-Medium': require('../../assets/fonts/LeagueSpartan-Medium.ttf'),

    });

    return (
        <View style={viewStyles.container}>
            <View style={viewStyles.topBar}>
                { /*    <Image source={require('.')} />*/}
            </View>
            <View style={viewStyles.backBar}>
            </View>
            <View style={viewStyles.headerContent}>
                <Text style={textStyles.headerSubtitle}>Please wait. Thinking in progress...</Text>
            </View>
            <View style={viewStyles.buttonContent}>
                <Image style={viewStyles.centerImage} source={require('../../assets/myAphasia.png')}/>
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
    centerLogo: {
        width: "80%",
        height: "80%",
    },
});

const textStyles = StyleSheet.create({
    headerSubtitle: {
        color: '#F4F1DE',
        fontSize: 40,
        //marginTop: "5%",
        textAlign: "center",
        fontFamily: 'LeagueSpartan-Medium',
        position: 'relative',
        //top: '0%',
    },
});

export default LoadingScreen;
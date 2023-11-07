import React , { useState , useEffect , useContext } from 'react';
import { Button, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from "@react-navigation/stack";

import DebugNavScreen from "../screens/DebugNavScreen";
import LocationPerm from "../screens/LocationPerm";
import Login from "../screens/Login";
import Opinions from "../screens/Opinions";
import Prompts from "../screens/Prompts";
import RecordAudio from "../screens/RecordAudio";
import Signup from "../screens/Signup";
import Topics from "../screens/Topics";
import Welcome from "../screens/Welcome";
import Main from "../screens/Main";
import Transcript from "../screens/Transcript"
import UserSettings from '../screens/UserSettings';
import QuestionsScreen from '../screens/QuestionsScreen'

const AppStack = createStackNavigator();

function NavStack() {
    return (
        <AppStack.Navigator screenOptions={{ headerShown: false}}>
            <AppStack.Screen name="debug_screen" component={DebugNavScreen} />
            <AppStack.Screen name="welcome_screen" component={Welcome} />
            <AppStack.Screen name="login_screen" component={Login} />
            <AppStack.Screen name="signup_screen" component={Signup} />
            <AppStack.Screen name="topics_screen" component={Topics} />
            <AppStack.Screen name="opinions_screen" component={Opinions} />
            <AppStack.Screen name="main_screen" component={Main} />
            <AppStack.Screen name="locationperm_screen" component={LocationPerm} />
            <AppStack.Screen name="recordaudio_screen" component={RecordAudio} />
            <AppStack.Screen name="prompts_screen" component={Prompts} />
            <AppStack.Screen name="transcript_screen" component={Transcript} />
            <AppStack.Screen name="usersett_screen" component={UserSettings} />
            <AppStack.Screen name="questions_screen" component={QuestionsScreen} />
        </AppStack.Navigator>
    );
}

export default function Home() {
    return(
        <NavigationContainer>
            <NavStack />
        </NavigationContainer>
    )
}


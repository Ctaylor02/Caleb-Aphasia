import React , { useState , useEffect , useContext } from 'react';
import { Button, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator, CardStyleInterpolators } from "@react-navigation/stack";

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
import LoadingScreen from '../screens/LoadingScreen'

const AppStack = createStackNavigator();

function NavStack() {
    return (
        <AppStack.Navigator screenOptions={{ headerShown: false}}>
            <AppStack.Screen name="debug_screen" component={DebugNavScreen} 
                options={{
                    title: 'Profile',
                    cardStyleInterpolator: CardStyleInterpolators.forFadeFromBottomAndroid,
                }}
            />
            <AppStack.Screen name="welcome_screen" component={Welcome} 
                options={{
                    title: 'Profile',
                    cardStyleInterpolator: CardStyleInterpolators.forFadeFromBottomAndroid,
                }}
            />
            <AppStack.Screen name="login_screen" component={Login} 
                options={{
                    title: 'Profile',
                    cardStyleInterpolator: CardStyleInterpolators.forFadeFromBottomAndroid,
                }}
            />
            <AppStack.Screen name="signup_screen" component={Signup} 
                options={{
                    title: 'Profile',
                    cardStyleInterpolator: CardStyleInterpolators.forFadeFromBottomAndroid,
                }}
            />
            <AppStack.Screen name="topics_screen" component={Topics} 
                options={{
                    title: 'Profile',
                    cardStyleInterpolator: CardStyleInterpolators.forFadeFromBottomAndroid,
                }}
            />
            <AppStack.Screen name="opinions_screen" component={Opinions} 
                options={{
                    title: 'Profile',
                    cardStyleInterpolator: CardStyleInterpolators.forFadeFromBottomAndroid,
                }}
            />
            <AppStack.Screen name="main_screen" component={Main} 
                options={{
                    title: 'Profile',
                    cardStyleInterpolator: CardStyleInterpolators.forFadeFromBottomAndroid,
                }}
            />
            <AppStack.Screen name="locationperm_screen" component={LocationPerm} 
                options={{
                    title: 'Profile',
                    cardStyleInterpolator: CardStyleInterpolators.forFadeFromBottomAndroid,
                }}
            />
            <AppStack.Screen name="recordaudio_screen" component={RecordAudio} 
                options={{
                    title: 'Profile',
                    cardStyleInterpolator: CardStyleInterpolators.forFadeFromBottomAndroid,
                }}
            />
            <AppStack.Screen name="prompts_screen" component={Prompts} 
                options={{
                    title: 'Profile',
                    cardStyleInterpolator: CardStyleInterpolators.forFadeFromBottomAndroid,
                }}
            />
            <AppStack.Screen name="transcript_screen" component={Transcript} 
                options={{
                    title: 'Profile',
                    cardStyleInterpolator: CardStyleInterpolators.forFadeFromBottomAndroid,
                }}
            />
            <AppStack.Screen name="usersett_screen" component={UserSettings} 
                options={{
                    title: 'Profile',
                    cardStyleInterpolator: CardStyleInterpolators.forFadeFromBottomAndroid,
                }}
            />
            <AppStack.Screen name="questions_screen" component={QuestionsScreen} 
                options={{
                    title: 'Profile',
                    cardStyleInterpolator: CardStyleInterpolators.forFadeFromBottomAndroid,
                }}
            />
            <AppStack.Screen name="loading_screen" component={LoadingScreen} 
                options={{
                    gestureEnabled: false,
                    title: 'Profile',
                    cardStyleInterpolator: CardStyleInterpolators.forFadeFromBottomAndroid,
                }}
            />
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


package com.example.w25_myaphasia.ui

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import com.example.w25_myaphasia.ui.screens.MainScreen
import com.example.w25_myaphasia.ui.screens.TrainingScreen
import com.example.w25_myaphasia.ui.theme.MyAphasiaTheme
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.WbSunny
import androidx.compose.material.icons.filled.NightsStay
import com.example.w25_myaphasia.speech.SpeechManager


class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val ACCESS_KEY = "LWsuMDkCFxyrcdcv7BDsi2bGZfvOdck6lzzQzJnaTfnsbxCqF0TSKA=="
        val MODEL_PATH = "file:///android_asset/cheetah_params.pv"
        val SpeechManager = SpeechManager(applicationContext, ACCESS_KEY, MODEL_PATH)

        setContent {
            MyAphasiaTheme(false) {
                AppNavigation(SpeechManager)
            }
        }

    }
}

@Composable
fun AppNavigation(speechManager: SpeechManager) {
    val navController = rememberNavController()
    NavHost(navController = navController, startDestination = "main") {
        composable("main") { MainScreen(navController, speechManager) }
        composable("training") { TrainingScreen(navController, speechManager) }
    }
}
package com.example.w25_myaphasia.ui

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.runtime.*
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import com.example.w25_myaphasia.ui.screens.MainScreen
import com.example.w25_myaphasia.ui.screens.TrainingScreen
import com.example.w25_myaphasia.ui.theme.MyAphasiaTheme
import com.example.w25_myaphasia.ui.screens.SpeechScreen


class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        setContent {
            MyAphasiaTheme(false) {
                AppNavigation()
            }
        }

    }
}

@Composable
fun AppNavigation() {
    val navController = rememberNavController()
    NavHost(navController = navController, startDestination = "main") {
        composable("main") { MainScreen(navController) }
        composable("training") { TrainingScreen(navController) }
        composable("speech") { SpeechScreen(navController) }
    }
}
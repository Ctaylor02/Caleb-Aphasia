package com.example.w25_myaphasia.ui

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.runtime.*
import androidx.lifecycle.viewmodel.compose.viewModel
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import com.example.w25_myaphasia.ui.screens.MainScreen
import com.example.w25_myaphasia.ui.screens.TrainingScreen
import com.example.w25_myaphasia.ui.screens.SpeechScreen
import com.example.w25_myaphasia.ui.theme.MyAphasiaTheme
import com.example.w25_myaphasia.ui.theme.ThemeViewModel
import android.view.Window
import androidx.compose.material3.MaterialTheme
import androidx.compose.ui.graphics.toArgb
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsControllerCompat

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        setContent {
            val themeViewModel: ThemeViewModel = viewModel()
            val isDarkMode = themeViewModel.isDarkMode

            MyAphasiaTheme(isDarkMode = isDarkMode) {
                val backgroundColor = MaterialTheme.colorScheme.background.toArgb()

                SideEffect {
                    window.decorView.setBackgroundColor(backgroundColor)
                }

                UpdateSystemUiColors(window, isDarkMode, backgroundColor)

                AppNavigation(themeViewModel)
            }
        }
    }
}

/**
 * Updates system UI colors dynamically (Status bar & Nav bar) to match the theme.
 */
@Composable
fun UpdateSystemUiColors(window: Window, isDarkMode: Boolean, backgroundColor: Int) {
    SideEffect {
        window.statusBarColor = backgroundColor
        window.navigationBarColor = backgroundColor

        val insetsController = WindowInsetsControllerCompat(window, window.decorView)
        insetsController.isAppearanceLightStatusBars = !isDarkMode
        insetsController.isAppearanceLightNavigationBars = !isDarkMode
    }
}

@Composable
fun AppNavigation(themeViewModel: ThemeViewModel) {
    val navController = rememberNavController()

    NavHost(navController = navController, startDestination = "main") {
        composable("main") { MainScreen(navController, themeViewModel) }
        composable("training") { TrainingScreen(navController, themeViewModel) }
        composable("speech") { SpeechScreen(navController, themeViewModel) }
    }
}

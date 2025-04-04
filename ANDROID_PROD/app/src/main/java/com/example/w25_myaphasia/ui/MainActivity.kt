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
import com.example.w25_myaphasia.ui.screens.WebViewScreen

/**
 * The main entry point of the application.
 * Sets up theming, system UI appearance, and navigation between app screens.
 */
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        setContent {
            // Access app-wide theme state
            val themeViewModel: ThemeViewModel = viewModel()
            val isDarkMode = themeViewModel.isDarkMode

            // Apply global theme
            MyAphasiaTheme(isDarkMode = isDarkMode) {
                val backgroundColor = MaterialTheme.colorScheme.background.toArgb()

                // Dynamically apply background color to window
                SideEffect {
                    window.decorView.setBackgroundColor(backgroundColor)
                }

                // Update system status/navigation bars to match theme
                UpdateSystemUiColors(window, isDarkMode, backgroundColor)

                // Start app navigation
                AppNavigation(themeViewModel)
            }
        }
    }
}

/**
 * Updates the system UI (status bar and navigation bar) colors and appearance
 * based on the current theme mode.
 *
 * @param window The current activity window.
 * @param isDarkMode Whether dark mode is active.
 * @param backgroundColor The background color to apply.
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

/**
 * Defines the navigation graph for the app using Jetpack Compose Navigation.
 * Determines which screen is shown at app launch and how navigation routes work.
 *
 * @param themeViewModel A shared view model for managing theme state across screens.
 */
@Composable
fun AppNavigation(themeViewModel: ThemeViewModel) {
    val navController = rememberNavController()

    NavHost(navController = navController, startDestination = "webview") {
        composable("webview") { WebViewScreen(navController, themeViewModel) }
        composable("main") { MainScreen(navController, themeViewModel) }
        composable("training") { TrainingScreen(navController, themeViewModel) }
        composable("speech") { SpeechScreen(navController, themeViewModel) }
    }
}
package com.example.w25_myaphasia.ui

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import com.example.w25_myaphasia.ui.screens.MainScreen
import com.example.w25_myaphasia.ui.screens.TrainingScreen
import com.example.w25_myaphasia.ui.theme.MyAphasiaTheme

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MyAphasiaTheme {
                TrainingScreen() // Calls the training UI composable
            }
        }
    }
}

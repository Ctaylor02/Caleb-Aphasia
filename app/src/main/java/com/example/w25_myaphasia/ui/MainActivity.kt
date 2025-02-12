package com.yourapp.ui

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import com.yourapp.ui.screens.MainScreen
import com.example.w25_myaphasia.ui.theme.MyAphasiaTheme

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MyAphasiaTheme {
                MainScreen() // Calls the main UI composable
            }
        }
    }
}

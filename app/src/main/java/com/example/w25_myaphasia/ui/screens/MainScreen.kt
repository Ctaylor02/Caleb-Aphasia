package com.example.w25_myaphasia.ui.screens

import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.navigation.NavController
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.navigation.compose.rememberNavController
import com.example.w25_myaphasia.speech.SpeechManager
import com.example.w25_myaphasia.ui.theme.MyAphasiaTheme

@Composable
fun MainScreen(navController: NavController, speechManager: SpeechManager) {
    var isDarkMode by remember { mutableStateOf(false) } // Local theme state

    MyAphasiaTheme(isDarkMode = isDarkMode) {
        Box(
            modifier = Modifier.fillMaxSize(),
            contentAlignment = Alignment.Center
        ) {
            Column(
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.spacedBy(16.dp)
            ) {
                Text(
                    text = "Welcome to the MyAphasia App!",
                    fontSize = 24.sp
                )
                Button(onClick = { navController.navigate("training") }) {
                    Text("Training")
                }
                Button(onClick = { navController.navigate("speech") }) {
                    Text("Speech-to-Text")
                }
            }

            // Theme Switch Button in top right corner
            IconButton(
                onClick = { isDarkMode = !isDarkMode },
                modifier = Modifier
                    .padding(16.dp)
                    .align(Alignment.TopEnd)
            ) {
                Icon(
                    imageVector = if (isDarkMode) Icons.Default.WbSunny else Icons.Default.NightsStay,
                    contentDescription = "Toggle Theme"
                )
            }
        }
    }
}

@Preview(showBackground = true)
@Composable
fun PreviewMainScreen() {
    val navController = rememberNavController()
    MainScreen(navController)
}

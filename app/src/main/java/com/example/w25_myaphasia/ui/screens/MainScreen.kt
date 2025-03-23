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
import com.example.w25_myaphasia.ui.theme.MyAphasiaTheme
import com.example.w25_myaphasia.ui.theme.ThemeViewModel

@Composable
fun MainScreen(navController: NavController, themeViewModel: ThemeViewModel) {
    MyAphasiaTheme(isDarkMode = themeViewModel.isDarkMode) {
        Surface(
            modifier = Modifier.fillMaxSize(),
            color = MaterialTheme.colorScheme.background
        ) {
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
                        fontSize = 24.sp,
                        color = MaterialTheme.colorScheme.onBackground
                    )
                    Button(onClick = { navController.navigate("training") }) {
                        Text("Training", color = MaterialTheme.colorScheme.onBackground)
                    }
                    Button(onClick = { navController.navigate("speech") }) {
                        Text("Speech-to-Text", color = MaterialTheme.colorScheme.onBackground)
                    }
                }

                // Theme Switch Button
                IconButton(
                    onClick = { themeViewModel.toggleTheme() },
                    modifier = Modifier
                        .padding(16.dp)
                        .align(Alignment.TopEnd)
                ) {
                    Icon(
                        imageVector = if (themeViewModel.isDarkMode) Icons.Default.WbSunny else Icons.Default.NightsStay,
                        contentDescription = "Toggle Theme",
                        tint = MaterialTheme.colorScheme.primary
                    )
                }
            }
        }
    }
}

@Preview(showBackground = true)
@Composable
fun PreviewMainScreen() {
    val navController = rememberNavController()
    val themeViewModel = ThemeViewModel()
    MainScreen(navController, themeViewModel)
}

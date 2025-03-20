package com.example.w25_myaphasia.ui.screens

import android.app.Application
import androidx.compose.foundation.layout.*
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Mic
import androidx.compose.material.icons.filled.MicOff
import androidx.compose.material.icons.filled.NightsStay
import androidx.compose.material.icons.filled.WbSunny
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.livedata.observeAsState
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.lifecycle.LiveData
import androidx.lifecycle.MutableLiveData
import androidx.lifecycle.viewmodel.compose.viewModel
import androidx.navigation.NavController
import com.example.w25_myaphasia.speech.SpeechViewModel
import androidx.navigation.compose.rememberNavController
import com.example.w25_myaphasia.ui.theme.MyAphasiaTheme

@Composable
fun SpeechScreen(navController: NavController, viewModel: SpeechViewModel = viewModel()) {
    var isDarkMode by remember { mutableStateOf(false) }

    // Observe isRecording state from ViewModel
    val isRecording by viewModel.isRecordingLive.observeAsState(false)

    MyAphasiaTheme(isDarkMode = isDarkMode) {
        Box(modifier = Modifier.fillMaxSize()) {
            Column(
                modifier = Modifier.fillMaxSize(),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                Button(onClick = { navController.navigate("main") }, modifier = Modifier.padding(16.dp)) {
                    Text("Back to Main")
                }
                Spacer(modifier = Modifier.weight(1f))
                Button(
                    onClick = {
                        if (isRecording) {
                            viewModel.stopRecording()
                        } else {
                            viewModel.startRecording()
                        }
                    },
                    modifier = Modifier.padding(16.dp)
                ) {
                    Icon(
                        imageVector = if (isRecording) Icons.Default.MicOff else Icons.Default.Mic,
                        contentDescription = if (isRecording) "Stop Recording" else "Start Recording"
                    )
                    Spacer(modifier = Modifier.width(8.dp))
                    Text(if (isRecording) "Stop Recording" else "Start Recording")
                }
                Spacer(modifier = Modifier.weight(1f))
            }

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
fun PreviewSpeechScreen() {
    val navController = rememberNavController()
    SpeechScreen(navController)
}
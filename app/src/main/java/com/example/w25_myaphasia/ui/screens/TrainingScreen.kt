package com.example.w25_myaphasia.ui.screens

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.viewmodel.compose.viewModel
import androidx.navigation.NavController
import androidx.navigation.compose.rememberNavController
import com.example.w25_myaphasia.training.TrainingViewModel
import com.example.w25_myaphasia.ui.theme.MyAphasiaTheme
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import com.example.w25_myaphasia.speech.SpeechManager

@Composable
fun TrainingScreen(navController: NavController, viewModel: TrainingViewModel = viewModel(), speechManager: SpeechManager) {
    var isDarkMode by remember { mutableStateOf(false) } // Local theme state

    MyAphasiaTheme(isDarkMode = isDarkMode) {
        val uiState by viewModel.uiState.collectAsState()
        val listState = rememberLazyListState()

        Box(modifier = Modifier.fillMaxSize()) {
            Column(modifier = Modifier.fillMaxSize()) {
                Button(onClick = { navController.navigate("main") }, modifier = Modifier.padding(16.dp)) {
                    Text("Back to Main")
                }
                LazyColumn(
                    state = listState,
                    modifier = Modifier.weight(1f).padding(16.dp),
                    horizontalAlignment = Alignment.Start
                ) {
                    item {
                        Text("Answer these questions:", fontSize = 20.sp, modifier = Modifier.padding(bottom = 12.dp))
                    }
                    items(uiState.questions.size) { index ->
                        val question = uiState.questions[index]
                        Spacer(modifier = Modifier.height(12.dp))
                        Text(question.text, fontSize = 16.sp, modifier = Modifier.fillMaxWidth())
                        Column {
                            question.options.forEach { option ->
                                Row(
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .selectable(
                                            selected = (option == uiState.answers[index]),
                                            onClick = { viewModel.updateAnswer(index, option) }
                                        )
                                        .padding(8.dp),
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    RadioButton(
                                        selected = (option == uiState.answers[index]),
                                        onClick = { viewModel.updateAnswer(index, option) }
                                    )
                                    Spacer(modifier = Modifier.width(8.dp))
                                    Text(option, fontSize = 16.sp)
                                }
                            }
                        }
                    }
                    item {
                        Spacer(modifier = Modifier.height(20.dp))
                        Button(onClick = { viewModel.submitAnswers() }) {
                            Text("Submit")
                        }
                        Spacer(modifier = Modifier.height(16.dp))
                    }
                    uiState.generatedPrompt?.let { prompt ->
                        item {
                            Text("About You:", fontSize = 18.sp, color = MaterialTheme.colorScheme.primary)
                            Text(prompt, fontSize = 16.sp)
                        }
                    }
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
fun PreviewTrainingScreen() {
    val navController = rememberNavController()
    TrainingScreen(navController)
}

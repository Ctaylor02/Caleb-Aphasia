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
import com.example.w25_myaphasia.training.TrainingViewModel

/**
 * Composable function representing the TrainingScreen, where users answer multiple-choice questions.
 *
 * @param viewModel The ViewModel that manages UI state and logic.
 */
@Composable
fun TrainingScreen(viewModel: TrainingViewModel = viewModel()) {
    // Observes the UI state from the ViewModel
    val uiState by viewModel.uiState.collectAsState()
    val listState = rememberLazyListState() // Manages scrolling state

    // Main layout container
    Box(modifier = Modifier.fillMaxSize()) {
        Row(modifier = Modifier.fillMaxSize()) {
            // Scrollable list of questions
            LazyColumn(
                state = listState,
                modifier = Modifier
                    .weight(1f) // Takes up most of the screen width
                    .padding(16.dp),
                horizontalAlignment = Alignment.Start
            ) {
                // Header text
                item {
                    Text("Answer these questions:", fontSize = 20.sp, modifier = Modifier.padding(bottom = 12.dp))
                }

                // Dynamically generate question items
                items(uiState.questions.size) { index ->
                    val question = uiState.questions[index]
                    Spacer(modifier = Modifier.height(12.dp))
                    Text(question.text, fontSize = 16.sp, modifier = Modifier.fillMaxWidth())

                    // Display multiple-choice options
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

                // Submit button
                item {
                    Spacer(modifier = Modifier.height(20.dp))
                    Button(onClick = { viewModel.submitAnswers() }) {
                        Text("Submit")
                    }
                    Spacer(modifier = Modifier.height(16.dp))
                }

                // Displays the generated AI prompt after submission
                uiState.generatedPrompt?.let { prompt ->
                    item {
                        Text("About You:", fontSize = 18.sp, color = MaterialTheme.colorScheme.primary)
                        Text(prompt, fontSize = 16.sp)
                    }
                }
            }
        }
    }
}

/**
 * Preview function for displaying the TrainingScreen in the UI editor.
 */
@Preview(showBackground = true)
@Composable
fun PreviewTrainingScreen() {
    TrainingScreen()
}

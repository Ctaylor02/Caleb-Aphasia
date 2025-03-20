package com.example.w25_myaphasia.training

import androidx.lifecycle.ViewModel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.asStateFlow

/**
 * Manages the training logic by generating a summary prompt based on user responses.
 */
class TrainingManager {
    /**
     * Generates a descriptive prompt based on the user's selected answers.
     *
     * @param answers List of selected answers from the user.
     * @return A formatted string describing the user's responses.
     */
    fun generatePrompt(answers: List<String>): String {
        // TODO: Integrate AI Manager to generate a more personalized and dynamic prompt
        // - Replace static string formatting with AI-generated text
        // - Pass user-selected answers to AI Manager for processing
        // - Ensure proper error handling if AI response fails

        return "You are in the ${answers[0]} age group, enjoy ${answers[1]}, and describe yourself as ${answers[2]}."
    }
}

/**
 * ViewModel responsible for managing UI state in the training screen.
 */
class TrainingViewModel : ViewModel() {
    private val trainingManager = TrainingManager()

    // Holds the UI state using a StateFlow to ensure reactivity
    private val _uiState = MutableStateFlow(
        TrainingUIState(
            questions = listOf(
                // List of questions for the user
                Question("What is your age range?", listOf("18-30", "31-50", "51+")),
                Question(
                    "What is your favorite hobby?",
                    listOf("Reading", "Music", "Sports", "Gaming", "Cooking", "Painting", "Hiking", "Photography")
                ),
                Question(
                    "What is your occupation?",
                    listOf("Student", "Teacher", "Clerical", "Technical", "Healthcare", "Artist", "Entertainer", "Retail", "Self-Employed", "Unemployed", "Retired")
                )
            ),
            answers = List(3) { "" }, // Initially, all answers are empty
            generatedPrompt = null // No prompt is generated initially
        )
    )

    /**
     * Exposes the UI state as a read-only StateFlow.
     */
    val uiState = _uiState.asStateFlow()

    /**
     * Updates the user's selected answer for a specific question.
     *
     * @param index The index of the question being answered.
     * @param answer The selected answer for that question.
     */
    fun updateAnswer(index: Int, answer: String) {
        val updatedAnswers = _uiState.value.answers.toMutableList()
        updatedAnswers[index] = answer
        _uiState.value = _uiState.value.copy(answers = updatedAnswers)
    }

    /**
     * Submits the user's answers and generates a descriptive prompt.
     */
    fun submitAnswers() {
        val prompt = trainingManager.generatePrompt(_uiState.value.answers)
        _uiState.value = _uiState.value.copy(generatedPrompt = prompt)
    }
}

/**
 * Data class representing the UI state for the training screen.
 *
 * @property questions The list of questions displayed to the user.
 * @property answers The list of answers selected by the user.
 * @property generatedPrompt The generated descriptive prompt based on user responses.
 */
data class TrainingUIState(
    val questions: List<Question>,
    val answers: List<String>,
    val generatedPrompt: String?
)

/**
 * Data class representing a multiple-choice question.
 *
 * @property text The text of the question being asked.
 * @property options The list of possible answers.
 */
data class Question(
    val text: String,
    val options: List<String>
)

package com.example.w25_myaphasia.ui.screens

import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.sp

/**
 * MainScreen - A Composable function that displays a simple "Hello World!" text centered on the screen.
 */
@Composable
fun MainScreen() {
    Box(
        modifier = Modifier.fillMaxSize(),  // Makes the Box fill the entire available screen space
        contentAlignment = Alignment.Center  // Centers the content inside the Box
    ) {
        Text(
            text = "Hello World!",  // The displayed text
            fontSize = 24.sp  // Sets the text size to 24 scalable pixels
        )
    }
}

/**
 * PreviewMainScreen - A preview function for Android Studio that shows how MainScreen will look.
 */
@Preview(showBackground = true)  // Enables background in the preview for better visibility
@Composable
fun PreviewMainScreen() {
    MainScreen()  // Calls the MainScreen function for previewing
}
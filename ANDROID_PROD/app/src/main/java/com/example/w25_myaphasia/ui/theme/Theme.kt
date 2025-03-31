package com.example.w25_myaphasia.ui.theme

import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color

private val LightColors = lightColorScheme(
    primary = LightPrimaryColor,
    secondary = LightSecondaryColor,
    tertiary = LightTertiaryColor,
    background = LightBackgroundColor,
    onBackground = LightTextColor
)

private val DarkColors = darkColorScheme(
    primary = DarkPrimaryColor,
    secondary = DarkSecondaryColor,
    tertiary = DarkTertiaryColor,
    background = DarkBackgroundColor,
    onBackground = DarkTextColor
)

@Composable
fun MyAphasiaTheme(isDarkMode: Boolean, content: @Composable () -> Unit) {
    val colorScheme = if (isDarkMode) DarkColors else LightColors
    MaterialTheme(
        colorScheme = colorScheme,
        typography = Typography,
        content = content
    )
}
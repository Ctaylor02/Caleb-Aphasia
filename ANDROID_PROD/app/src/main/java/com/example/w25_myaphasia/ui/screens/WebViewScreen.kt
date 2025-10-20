package com.example.w25_myaphasia.ui.screens

import android.os.Handler
import android.os.Looper
import android.view.ViewGroup
import android.webkit.*
import android.widget.FrameLayout
import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import androidx.compose.ui.viewinterop.AndroidView
import androidx.navigation.NavController
import com.example.w25_myaphasia.ui.theme.ThemeViewModel
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.Alignment

/**
 * A screen that displays the https://myaphasia.com web application using a WebView.
 * Ensures the content loads completely and is properly visible within the Android WebView environment.
 *
 * @param navController Navigation controller for screen transitions.
 * @param themeViewModel Shared theme view model for UI customization.
 */
@Suppress("SetJavaScriptEnabled")
@Composable
fun WebViewScreen(navController: NavController, themeViewModel: ThemeViewModel) {
    val context = LocalContext.current
    var webViewVisible by remember { mutableStateOf(false) }

    Surface(
        modifier = Modifier.fillMaxSize()
    ) {
        Box(modifier = Modifier.fillMaxSize()) {
            // Always create the WebView but control its visibility via alpha
            AndroidView(
                factory = {
                    WebView(context).apply {
                        layoutParams = FrameLayout.LayoutParams(
                            ViewGroup.LayoutParams.MATCH_PARENT,
                            ViewGroup.LayoutParams.MATCH_PARENT
                        )

                        webChromeClient = object : WebChromeClient() {}
                        webViewClient = object : WebViewClient() {
                            override fun onPageFinished(view: WebView?, url: String?) {
                                super.onPageFinished(view, url)

                                // Delay to allow site's JavaScript (initAPI) to complete before revealing WebView
                                Handler(Looper.getMainLooper()).postDelayed({
                                    view?.evaluateJavascript(
                                        """
                                        (function ensureVisible() {
                                            const menu = document.getElementById("main-menu-section");
                                            if (menu && menu.style.display !== "none") {
                                                menu.scrollIntoView({behavior: 'auto', block: 'start'});
                                                window.scrollTo(0, 0);
                                                document.body.style.paddingTop = "48px";
                                                window.dispatchEvent(new Event('resize'));
                                            }
                                        })();
                                        """.trimIndent(),
                                        null
                                    )

                                    // 🔁 Then force Android layout to update
                                    Handler(Looper.getMainLooper()).postDelayed({
                                        view?.invalidate()
                                        view?.requestLayout()
                                        webViewVisible = true
                                    }, 500)
                                }, 2500)
                            }
                        }

                        settings.apply {
                            javaScriptEnabled = true
                            domStorageEnabled = true
                            useWideViewPort = true
                            loadWithOverviewMode = true
                            cacheMode = WebSettings.LOAD_DEFAULT
                            builtInZoomControls = false
                            displayZoomControls = false
                            layoutAlgorithm = WebSettings.LayoutAlgorithm.TEXT_AUTOSIZING
                        }

                        loadUrl("https://aphasiaapp-78c08.web.app")
                    }
                },
                modifier = Modifier
                    .fillMaxSize()
                    .padding(WindowInsets.systemBars.asPaddingValues())
                    .graphicsLayer { alpha = if (webViewVisible) 1f else 0f }
            )

            // Simple progress indicator shown while the WebView content is loading
            if (!webViewVisible) {
                CircularProgressIndicator(
                    modifier = Modifier
                        .align(Alignment.Center)
                        .size(48.dp),
                    color = Color.Blue
                )
            }
        }
    }
}
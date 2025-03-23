plugins {
    alias(libs.plugins.android.application)
    alias(libs.plugins.kotlin.android)
}

android {
    namespace = "com.example.w25_myaphasia"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.example.w25_myaphasia"
        minSdk = 24
        targetSdk = 35
        versionCode = 1
        versionName = "1.0"

        testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_11
        targetCompatibility = JavaVersion.VERSION_11
    }
    kotlinOptions {
        jvmTarget = "11"
    }

    buildFeatures {
        compose = true // Enables Jetpack Compose
    }

    composeOptions {
        kotlinCompilerExtensionVersion = "1.5.14" // Required for Compose
    }

}

dependencies {

    implementation(libs.androidx.core.ktx)
    implementation(libs.androidx.appcompat)
    implementation(libs.material)
    implementation(libs.androidx.activity)
    implementation(libs.androidx.constraintlayout)
    implementation(libs.androidx.navigation.compose)
    implementation(libs.androidx.runtime.livedata)
    testImplementation(libs.junit)
    androidTestImplementation(libs.androidx.junit)
    androidTestImplementation(libs.androidx.espresso.core)

    debugImplementation(libs.androidx.ui.tooling) // Debugging tools

    // Jetpack Compose Dependencies
    implementation(platform(libs.androidx.compose.bom)) // BOM for Compose
    implementation(libs.androidx.activity.compose) // Compose support for activities
    implementation(libs.androidx.ui) // Core UI components
    implementation(libs.androidx.material3) // Material 3 components
    implementation(libs.androidx.material.icons.extended) // Material Icons package
    implementation(libs.androidx.ui.tooling.preview) // Preview support
    implementation(libs.androidx.lifecycle.viewmodel.compose) // ViewModel for Compose

    // LiveData Dependencies
    implementation(libs.androidx.lifecycle.runtime.ktx) // Lifecycle-aware components

    //Picovoice Cheetah Dependencies
    implementation(libs.cheetah.android)

}
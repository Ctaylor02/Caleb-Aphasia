pluginManagement {
    repositories {
        google {
            content {
                includeGroupByRegex("com\\.android.*")
                includeGroupByRegex("com\\.google.*")
                includeGroupByRegex("androidx.*")
            }
        }
        mavenCentral()
        //maven("https://maven.picovoice.ai/")
        maven { url = uri("https://maven.picovoice.ai/") }
        gradlePluginPortal()
    }
}
dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
        //maven("https://maven.picovoice.ai/")
        maven { url = uri("https://maven.picovoice.ai/") }
    }
}

rootProject.name = "W25-MyAphasia"
include(":app")
 
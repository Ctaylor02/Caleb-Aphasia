package com.example.w25_myaphasia.speech

import android.content.Context
import ai.picovoice.cheetah.Cheetah
import ai.picovoice.cheetah.CheetahException
import ai.picovoice.cheetah.CheetahTranscript

class SpeechManager(private val context: Context, private val accessKey: String, private val modelPath: String) {
    private var cheetah: Cheetah? = null
    private var transcript = StringBuilder()

    init {
        try {
            cheetah = Cheetah.Builder()
                .setAccessKey(accessKey)
                .setModelPath(modelPath)
                .build(context)
        } catch (ex: CheetahException) {
            // Handle initialization error
            ex.printStackTrace()
        }
    }

    fun getNextAudioFrame(): ShortArray {
        // Implement your logic to capture the next audio frame
        // For example, using AudioRecord or any other audio capturing method
        return shortArrayOf() // Replace with actual audio frame data
    }

    fun startProcessing() {
        while (true) {
            try {
                val audioFrame = getNextAudioFrame()
                val partialResult: CheetahTranscript? = cheetah?.process(audioFrame)

                partialResult?.let {
                    transcript.append(it.transcript)

                    if (it.isEndpoint) {
                        val finalResult: CheetahTranscript? = cheetah?.flush()
                        finalResult?.let { transcript.append(it.transcript) }
                    }
                }
            } catch (ex: CheetahException) {
                // Handle processing error
                ex.printStackTrace()
            }
        }
    }

    fun getTranscript(): String {
        return transcript.toString()
    }

    fun release() {
        cheetah?.delete()
    }
}
package com.example.w25_myaphasia.speech

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.LiveData
import androidx.lifecycle.MutableLiveData
import ai.picovoice.cheetah.Cheetah
import ai.picovoice.cheetah.CheetahException
import ai.picovoice.cheetah.CheetahTranscript
import android.Manifest
import android.content.pm.PackageManager
import android.media.AudioFormat
import android.media.AudioRecord
import android.media.MediaRecorder
import androidx.core.app.ActivityCompat

class SpeechViewModel(application: Application? = null) : AndroidViewModel(application ?: Application()) {

    private val ACCESS_KEY = "LWsuMDkCFxyrcdcv7BDsi2bGZfvOdck6lzzQzJnaTfnsbxCqF0TSKA=="
    private val MODEL_PATH = "file:///android_asset/cheetah_params.pv"
    private var cheetah: Cheetah? = null
    private var isRecording = false
    private var audioThread: Thread? = null

    private val _transcript = MutableLiveData("")
    val transcript: LiveData<String> = _transcript

    private val _isRecordingLive = MutableLiveData(false)
    open val isRecordingLive: LiveData<Boolean> = _isRecordingLive

    init {
        application?.let {
            try {
                cheetah = Cheetah.Builder()
                    .setAccessKey(ACCESS_KEY)
                    .setModelPath(MODEL_PATH)
                    .build(it.applicationContext)
            } catch (ex: CheetahException) {
                ex.printStackTrace()
            }
        }
    }

    open fun startRecording() {
        if (isRecording) return
        isRecording = true
        _isRecordingLive.postValue(true)

        audioThread = Thread {
            val sampleRate = 44100
            val bufferSize = AudioRecord.getMinBufferSize(sampleRate, AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT)

            if (ActivityCompat.checkSelfPermission(getApplication(), Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
                return@Thread
            }

            val audioRecord = AudioRecord(
                MediaRecorder.AudioSource.MIC,
                sampleRate,
                AudioFormat.CHANNEL_IN_MONO,
                AudioFormat.ENCODING_PCM_16BIT,
                bufferSize
            )

            val audioData = ShortArray(bufferSize / 2)
            audioRecord.startRecording()

            while (isRecording) {
                val readSize = audioRecord.read(audioData, 0, audioData.size)
                if (readSize > 0) {
                    try {
                        val partialResult: CheetahTranscript? = cheetah?.process(audioData)
                        partialResult?.let {
                            _transcript.postValue(_transcript.value + it.transcript)

                            if (it.isEndpoint) {
                                val finalResult: CheetahTranscript? = cheetah?.flush()
                                finalResult?.let { _transcript.postValue(_transcript.value + it.transcript) }
                            }
                        }
                    } catch (ex: CheetahException) {
                        ex.printStackTrace()
                    }
                }
            }

            audioRecord.stop()
            audioRecord.release()
        }

        audioThread?.start()
    }

    open fun stopRecording() {
        isRecording = false
        _isRecordingLive.postValue(false)
        audioThread?.join() // Wait for the thread to finish
    }

    override fun onCleared() {
        super.onCleared()
        stopRecording()
        cheetah?.delete()
    }
}

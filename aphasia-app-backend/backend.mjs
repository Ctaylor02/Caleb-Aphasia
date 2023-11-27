import Hapi from '@hapi/hapi'
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import fs from 'fs'
import Ffmpeg from 'fluent-ffmpeg';
import fetch from 'node-fetch';
import 'dotenv/config';


const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const url = 'https://api.assemblyai.com/v2/upload';
const url2 = 'https://api.assemblyai.com/v2/transcript';
const url3 = 'https://api.assemblyai.com/v2/transcript'
let transcript;
let id;



const createAssemblyURL = (ePath) => {
    return new Promise(async (resolve, reject) => {
        try {
            const data = await fs.promises.readFile(ePath);

            const params = {
                headers: {
                    "authorization": process.env.ASSEMBLYAI_API_KEY,
                    "Transfer-Encoding": "chunked"
                },
                body: data,
                method: 'POST'
            };

            const response = await fetch(url, params);
            const responseData = await response.json();

            console.log('Success:', responseData);
            const uploadUrl = responseData['upload_url'];

            try {
                id = await getTranscriptionID(uploadUrl);
                resolve(id); // Resolve the promise with the ID
            } catch (error) {
                reject(error);
            }
        } catch (error) {
            console.error('Error:', error);
            reject(error);
        }
    });
}

const getTranscriptionID = (uploadURL) => {
    return new Promise(async(resolve, reject) => {
        try{
            const data = {
                "audio_url": uploadURL
            };

            const params2 = {
                headers: {
                    "authorization": process.env.ASSEMBLYAI_API_KEY,
                    "content-type": "application/json",
                },
                body: JSON.stringify(data),
                method: "POST"
            };
            const response = await fetch(url2,params2)
            const responseData = await response.json();
            console.log("Got the transcription id")
            const transID = responseData['id']

            try{
                transcript = await getTranscription(transID)
                resolve(transcript)
            } catch (error) {
                reject(error);
            }
        } catch (error) {
            console.error('Error:', error);
            reject(error);
        }
    });
}


const getTranscription = async (transcriptID) => {
    let transcript;
    
    const url3 = url2 + "/" + transcriptID;
    const params3 = {
      headers: {
        "authorization": process.env.ASSEMBLYAI_API_KEY,
        "content-type": "application/json",
      },
      method: 'GET'
    };
  
    while (!transcript) {
      try {
        const response = await fetch(url3, params3);
        const data = await response.json();
  
        if (data['text']) {
          transcript = data['text'];
          console.log("This is the transcript:", transcript);
        } else {
          console.log("Transcript not ready, retrying...");
          // Add a delay before the next fetch attempt (e.g., 1 second)
          await new Promise(resolve => setTimeout(resolve, 1000));
        }
      } catch (error) {
        console.error('Error:', error);
        throw error; // Rethrow the error if fetch fails
      }
    }
  
    return transcript;
  };

const init = async () => {
    const server = Hapi.server({
        port: 3005,
        host: '0.0.0.0',
        debug: { request: ['error'] }
    });

    server.route({
        method: 'POST',
        path: '/upload',
        config: {
            handler: async (request, h) => {
            request.log
            const data = request.payload;

            // Assuming you are expecting a file named 'file'
            if (data.file) {
                //console.log("recieved data")
                    const name = data.file.hapi.filename;
                    const sizeInBytes = data.file.hapi.bytes;
                    //console.log("file: ", data.file.hapi)
                    const path = __dirname + "/uploads/" + name;
                    const encodedPath = __dirname + "/uploads/encoded_" + name;
                    const file = fs.createWriteStream(path);
                    file.on('error', (err) => console.error(err));
    
                    data.file.pipe(file);
                    return new Promise(resolve => {
                        data.file.on('end', async (err) => { 
                            // const ret = {
                            //     filename: data.name,
                            //     headers: data.file.hapi.headers
                            // }
                            // Ffmpeg()
                            //     .input(path)
                            //     .outputOptions([
                            //         '-f s16le',
                            //         '-acodec pcm_s16le',
                            //         '-vn',
                            //         '-ac 1',
                            //         '-ar 41k',
                            //         '-map_metadata -1'
                            //     ])
                            //     .save(encodedPath)
                                // .on('end', async () => {
                                await createAssemblyURL(path)

                                fs.unlinkSync(path)
                                //fs.unlinkSync(encodedPath)
                                resolve({ message: 'Ready to transcribe', transcript });
                                })

                        })
                    // })
            }

            return 'No file received';
        },
            payload: {
                output: 'stream',
                parse: true,
                multipart: true,
                maxBytes: 6158000,
            },
        },
    });

    await server.start();
    console.log('Server running on %s', server.info.uri);
};

process.on('unhandledRejection', (err) => {
    console.log(err);
    process.exit(1);
});

init();

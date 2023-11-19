import fs from 'fs'
import axios from 'axios'
import FormData from 'form-data';

// Assuming you have a file to upload
const filePath = 'blah.wav';

// Read the file
const fileContent = fs.readFileSync(filePath);
console.log('Buffer Length:', Buffer.from(fileContent).length);

// Create FormData object
const formData = new FormData();
// Append the file content as a Blob
formData.append('file', Buffer.from(fileContent), {
    filename: 'file.wav', // Set the desired filename
    contentType: 'audio/wav', // Set the appropriate content type
});

// Make the POST request
axios.post('http://0.0.0.0:3005/upload', formData, {
    headers: {
        ...formData.getHeaders(), // Include FormData headers
    },
})
    .then(response => {
        console.log('Success:', response.data);
    })
    .catch(error => {
        console.error('Error:', error);
    });

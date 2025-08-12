import axios from 'axios';
// import the dont 
import dotenv from 'dotenv';

// load dotenv
dotenv.config(); 

async function getEmbeddings(data) {
    let config = {
        method: 'post',
        maxBodyLength: Infinity,
        url: 'https://router.huggingface.co/hf-inference/models/sentence-transformers/all-MiniLM-L6-v2/pipeline/feature-extraction',
        headers: {
            'Authorization': `Bearer ${process.env.HUGGING_FACE_TOKEN}`,
            'Content-Type': 'application/json'
        },
        data: {
            inputs: data  // ✅ pass raw string or array of strings here
        }
    };
    // 
    try {
        const response = await axios.request(config);
        console.log('response->', response.data);
        return response.data;
    } catch (err) {
        console.error('HuggingFace API error:', err.response?.data || err.message);
    }
}

export{
    getEmbeddings
}

// getEmbeddings("I love sci fi movies.")
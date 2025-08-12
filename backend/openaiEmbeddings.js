import OpenAI from 'openai';
import dotenv from 'dotenv';


// load dotenv
dotenv.config();

const openai = new OpenAI({
    apiKey: process.env.OTHER_OPENAI_API_KEY, // use the other key if available
});

async function getEmbedding(data) {
    try {
        const res = await openai.embeddings.create({
            model: 'text-embedding-ada-002',
            input: data, // ✅ pass raw string or array of strings here
        });
        console.log('response-> vector em length', res.data[0].embedding.length); // should be 1536
        console.log('response->', res.data[0].embedding); // vector embedding

        return res.data[0].embedding; // return the vector embedding
    } catch (error) {
        console.log('OpenAI API error:', error.response?.data || error.message);

    }

}

// getEmbedding("I love sci fi movies.");

export {
    getEmbedding
}
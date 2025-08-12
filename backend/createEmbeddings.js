import { getCollection, closeConn } from "./db.js";
import { getEmbeddings } from "./getHuggingFaceEmbeddings.js";

const collection = 'sample_movies_v1';

async function updateMoviewDataWithEmbeddings() {
    try {
        const moviesColl = await getCollection(collection);
        const cursor = moviesColl.find({
            Plot: { $exists: true }
        });
        for await (const doc of cursor) {
            // make input text for embedding by combining relevant fields 
            const inputText = `${doc.Plot} ${doc.Genre} ${doc.Title} ${doc.Actors}`
            // send the input text to getEmbeddings function for generating embeddings
            const embedding = await getEmbeddings(inputText);

            // add the plot_embedding field to the document 
            doc['plot_embedding'] = embedding;

            // update the document in the collection
            const result = await moviesColl.updateOne(
                { _id: doc._id },               // Filter
                { $set: doc },                  // Update operation
                { upsert: true }                // Upsert option
            );
            // print the result of the update operation
            console.log('result->', result);
        }
        console.log('Documents updated successfully.');

        // check if all documents have plot_embedding field or not

    } catch (err) {
        console.error(err);
    } finally {
        await closeConn();
    }
}

// check if all documents have plot_embedding field or not
async function check_Embeddings() {
    try {
        const coll = await getCollection(collection);

        const totalDocs = await coll.countDocuments();
        const withEmbedding = await coll.countDocuments({
            plot_embedding: { $exists: true, $type: "array" }
        });

        if (withEmbedding === totalDocs) {
            console.log("✅ All have plot_embedding");
        } else {
            console.log(`❌ Some missing plot_embedding (${withEmbedding}/${totalDocs})`);
        }

    } catch (err) {
        console.error("Error checking embeddings:", err);
    } finally {
        await closeConn();
    }
};

updateMoviewDataWithEmbeddings();
check_Embeddings()
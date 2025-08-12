import { connectToMongo, getCollection } from './db.js';

(async () => {
    try {
        await connectToMongo();
        const movies = await getCollection("sample_movies_v1");
        const firstMovie = await movies.findOne({});
        console.log("First movie:", firstMovie);
        process.exit(0);
    } catch (err) {
        console.error("Error:", err);
        process.exit(1);
    }
})();

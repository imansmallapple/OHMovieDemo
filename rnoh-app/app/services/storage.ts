import { Client, Databases, ID, Query } from "appwrite";
import { CONFIG } from "../config";
import { Movie } from "../interfaces";

const DATABASE_ID = CONFIG.APPWRITE_DATABASE_ID;
const COLLECTION_ID = "favs_new";

const client = new Client()
  .setEndpoint(CONFIG.APPWRITE_ENDPOINT)
  .setProject(CONFIG.APPWRITE_PROJECT_ID);

(client as any).headers['X-Appwrite-Key'] = CONFIG.APPWRITE_API_KEY;
const database = new Databases(client);

export const saveMovie = async (movie: Movie) => {
  try {
    await database.createDocument(DATABASE_ID, COLLECTION_ID, ID.unique(), {
      movieid: movie.id,
      title: movie.title,
      poster: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
      rating: movie.vote_average,
      date: movie.release_date
    });
    return true;
  } catch (e) {
    console.error('Save to Appwrite failed:', e);
    return false;
  }
};

export const removeMovie = async (movieId: number) => {
  try {
    const result = await database.listDocuments(DATABASE_ID, COLLECTION_ID, [
      Query.equal("movieid", movieId),
    ]);
    if (result.documents.length > 0) {
      await database.deleteDocument(DATABASE_ID, COLLECTION_ID, result.documents[0].$id);
    }
    return true;
  } catch (e) {
    console.error('Remove from Appwrite failed:', e);
    return false;
  }
};

export const getSavedMovies = async (): Promise<Movie[]> => {
  try {
    // 关键修复：增加 Query.orderDesc("$createdAt") 确保最新收藏在最前
    const result = await database.listDocuments(DATABASE_ID, COLLECTION_ID, [
      Query.orderDesc("$createdAt")
    ]);
    
    return result.documents.map((doc: any) => ({
      id: doc.movieid,
      title: doc.title,
      poster_path: doc.poster.replace('https://image.tmdb.org/t/p/w500', ''),
      vote_average: doc.rating,
      release_date: doc.date,
      adult: false,
      backdrop_path: '',
      genre_ids: [],
      original_language: '',
      original_title: '',
      overview: '',
      popularity: 0,
      video: false,
      vote_count: 0
    }));
  } catch (e) {
    console.error('Get from Appwrite failed:', e);
    return [];
  }
};

export const isMovieSaved = async (movieId: number): Promise<boolean> => {
  try {
    const result = await database.listDocuments(DATABASE_ID, COLLECTION_ID, [
      Query.equal("movieid", movieId),
    ]);
    return result.documents.length > 0;
  } catch (e) {
    return false;
  }
};

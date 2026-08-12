import express from 'express';
import {authorizeModification} from '../middleware/authorize.js'
import { addMovie, deleteMovie, getWatchlist, updateMovie } from '../utils/db.js';
const router = express.Router();

router.get("/:userId", (req,res,next)=>{
    const watchlist = getWatchlist(Number(req.params.userId));
    return res.status(200).json(watchlist);
});

router.post("/:userId/movies",authorizeModification , (req, res, next)=>{    
    const userId = Number(req.params.userId);
    const movieData = req.body;    
    addMovie(userId, movieData);    
    return  res.status(201).json({"message": "Movie added"});
})

router.put('/:userId/movies/:movieId', authorizeModification, (req,res,next)=>{    
    const userId = Number(req.params.userId);
    const movieId = Number(req.params.movieId);
    const updates = req.body;   
    updateMovie(userId, movieId, updates);
    return  res.status(200).json({message: "Movie updated"});   
});

router.delete("/:userId/movies/:movieId", authorizeModification , (req,res,next)=>{    
    const userId = Number(req.params.userId);
    const movieId =Number(req.params.movieId);
    deleteMovie(userId,movieId);
    return  res.status(200).json({message: "Movie deleted!"});    
})
export default router;
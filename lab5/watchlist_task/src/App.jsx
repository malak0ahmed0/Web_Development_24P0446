import { useState } from 'react'
import './App.css'

function App() {
const [movies, setMovies] = useState([])
const [movieName, setMovieName] = useState('')

function addMovie() {
if (movieName.trim() === '') {
return
}

const newMovie = {
  id: Date.now(),
  name: movieName.trim(),
  review: '',
  rating: 0,
}

setMovies([...movies, newMovie])
setMovieName('')
}

function removeMovie(id) {
setMovies(movies.filter((movie) => movie.id !== id))
}

function updateReview(id, review) {
setMovies(
movies.map((movie) =>
movie.id === id ? { ...movie, review: review } : movie
)
)
}

function updateRating(id, rating) {
setMovies(
movies.map((movie) =>
movie.id === id ? { ...movie, rating: rating } : movie
))}
return ( <div className="app"> <h1>🎬 Movie Watchlist</h1> <p>Keep track of the movies you watch!</p>

  <div className="movies">
    <h2>My Movies 🍿</h2>

    <div className="add-movie">
      <input
        type="text"
        placeholder="Enter movie name..."
        value={movieName}
        onChange={(e) => setMovieName(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            addMovie()
          }
        }}
      />

      <button onClick={addMovie}>Add Movie</button>
    </div>

    {movies.length === 0 ? (
      <p className="empty-message">
        Your watchlist is waiting for its first movie!
      </p>
    ) : (
      <div className="movie-list">
        {movies.map((movie) => (
          <div className="movie-card" key={movie.id}>
            <div className="movie-header">
              <h3>{movie.name}</h3>
              <button
                className="remove-button"
                onClick={() => removeMovie(movie.id)}
              >
                Remove
              </button>
            </div>

            <label>Review</label>

            <textarea
              placeholder="Write your review..."
              value={movie.review}
              onChange={(e) => updateReview(movie.id, e.target.value)}
            />

            <label>Rating</label>

            <div className="rating">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  className="star-button"
                  onClick={() => updateRating(movie.id, star)}
                  aria-label={`Rate ${star} stars`}
                >
                  {star <= movie.rating ? '⭐' : '☆'}
                </button>
              ))}
            </div>

            <p className="rating-text">
              Your rating: {movie.rating} {movie.rating === 1 ? 'star' : 'stars'}
            </p>

            <p className="rating-emojis">
              {movie.rating > 0
                ? '⭐'.repeat(movie.rating)
                : 'Not rated yet'}
            </p>
          </div>
        ))}
      </div>
    )}
  </div>
</div>
)}

export default App

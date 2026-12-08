// import CastList from "./components/CastList";
import Header from "./components/Header";
import MoiveInfo from "./components/MovieInfo";
import RecommendedMovies from "./components/RecommendedMovies";

import { mainMovieCast, mainMovieReview, movies } from "./data/movies";
import CastList from "./components/CastList";
import ReviewList from "./components/ReviewList";

// import RecommendedMovies from "./components/RecommendedMovies";
// import ReviewList from "./components/ReviewList";
// import Synopsis from "./components/Synopsis";

function App() {
  return (
    <div className="min-h-screen bg-[#FFF3E3] text-gray-600">
      <Header />
      <main className="mx-auto max-w-5xl p-6">
        {/* 영화 정보 */}
        <section id="info">
          <MoiveInfo movie={movies[0]} reviews={mainMovieReview} />
        </section>
        {/* 캐스트 */}
        <section id="cast">
          <CastList casts={mainMovieCast} />
        </section>
        {/* 관객리뷰 */}
        <section id="review">
          <ReviewList reviews={mainMovieReview} />
        </section>
        {/* 추천 영화 */}
        <section id="recmd">
          <RecommendedMovies rcmMovies={movies.slice(1, 4)} />
        </section>
      </main>
      <footer className="border-t text-center border-gray-300 text-gray-400 text-xs pb-1.5 pt-0.5">
        copywright leejihye
      </footer>
    </div>
  );
}

export default App;

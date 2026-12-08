import type { Movie } from "../types";

type Props = {
  rcmMovies: Movie[];
};

export default function RecommendedMovies({ rcmMovies }: Props) {
  return (
    <section className="flex-col mx-5 my-3">
      {/* 추천영화 */}
      <div className="mt-5 px-4">
        <h2 className="font-bold">함께 보면 좋은 영화</h2>
      </div>
      {/* 영화 카드 */}
      <div className="flex gap-3 m-3">
        {rcmMovies.map((rcmmovie) => (
          <article
            key={rcmmovie.title}
            className="flex flex-col flex-1 min-w-0 gap-1 text-center"
          >
            <img
              src={rcmmovie.poster}
              alt={rcmmovie.poster}
              // aspect로 가로 2:세로3 / object-cover로 영역 꽉 채우기/ w-full 포스터가 카드 가로 너비 채움
              className="w-full aspect-2/3 object-cover rounded-md"
            ></img>
            <div className="text-[14px]">{rcmmovie.title}</div>
            <div className="text-[12px]">
              {rcmmovie.genre} · {rcmmovie.time}분
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

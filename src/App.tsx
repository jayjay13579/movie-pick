// import CastList from "./components/CastList";
import Header from "./components/Header";
// import MovieInfo from "./components/MovieInfo";
// import RecommendedMovies from "./components/RecommendedMovies";
// import ReviewList from "./components/ReviewList";
// import Synopsis from "./components/Synopsis";

function App() {
  return (
    <div className="min-h-screen bg-[#2F4A63] text-white">
      <Header />
      {/* 본문: 큰 화면(lg)에서는 3칸 그리드 */}
      <main className="mx-auto grid max-w-5xl gap-6 p-6 lg:grid-cols-3">
        {/* 왼쪽 2칸: 메뉴 영역 (검색창·로딩 문구는 나중에 section 위에 들어옵니다) */}
        <div className="lg:col-span-2">
          {/* 메뉴 카드 목록: 작은 화면 1열, sm(640px~) 2열 */}
          <section className="grid gap-4 sm:grid-cols-2">
            {/* 메뉴 카드 - MenuCard 컴포넌트로 분리해서 import한 것을 호출 */}
            {/* <MenuCard />
            <MenuCard /> */}
          </section>
        </div>
        {/* 오른쪽 1칸: 장바구니 */}
        <aside className="h-fit rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold">장바구니</h2>
          {/* 빈 장바구니 안내 */}
          <p className="mt-2 text-stone-500">메뉴를 담아 보세요.</p>
        </aside>
      </main>
    </div>
  );
}

export default App;

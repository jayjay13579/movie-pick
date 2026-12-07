// 상단 헤더: MOVIE PICK 제목, 소개 / 출연진 / 리뷰 카테고리

export default function Header() {
  return (
    <header className="bg-[#FF7171] px-10 py-3 tracking-wider flex justify-between items-center">
      <div>
        <h1 className="text-[#FFF3E3] text-xl font-bold">MOVIE PICK</h1>
      </div>
      {/* 카테고리 클릭 */}
      <nav className="text-[#FFF3E3]">
        {/*  */}
        <ul className="flex divide-x text-sm">
          <li className="flex px-3 h-4 items-center">
            <a href="">영화 정보</a>
          </li>
          <li className="flex px-3 h-4 items-center">
            <a href="">출연진</a>
          </li>
          <li className="flex px-3 h-4 items-center">
            <a href="">리뷰</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

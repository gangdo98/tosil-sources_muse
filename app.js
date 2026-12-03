/* 토실이 이야기 소스 모음
   디자인: 기존 가족 사이트와 동일 (크림 #FBF6EC / 민트 #2F7F68 / Pretendard + Gowun Batang)
   비교에서 배운 것 반영: 상단 이동 버튼·하단 플로팅 버튼·푸터 링크, 캐시 버스팅, safe-area.
   사용 여부(체크박스)는 이 기기에만 저장해요 (localStorage). Firebase는 쓰지 않아요.
   소스 데이터: 아래 SOURCES 배열에 {bucket, date, title, content, url, source}를 추가하면
   카테고리별 목록에 자동 반영돼요. bucket은 아래 BUCKETS의 id 중 하나.
*/
(function(){
"use strict";

var BIRTH = new Date(2027, 3, 12); // 출산 예정일 2027-04-12
var LS_USED = "tosil.sources.used.v1";

/* ---------- 14개 구간 (D-day 10일 단위, 출산일까지) ---------- */
var BUCKETS = [
  { id: "D-130~139", label: "D-130~139", from: 139, to: 130 },
  { id: "D-120~129", label: "D-120~129", from: 129, to: 120 },
  { id: "D-110~119", label: "D-110~119", from: 119, to: 110 },
  { id: "D-100~109", label: "D-100~109", from: 109, to: 100 },
  { id: "D-90~99",   label: "D-90~99",   from: 99,  to: 90 },
  { id: "D-80~89",   label: "D-80~89",   from: 89,  to: 80 },
  { id: "D-70~79",   label: "D-70~79",   from: 79,  to: 70 },
  { id: "D-60~69",   label: "D-60~69",   from: 69,  to: 60 },
  { id: "D-50~59",   label: "D-50~59",   from: 59,  to: 50 },
  { id: "D-40~49",   label: "D-40~49",   from: 49,  to: 40 },
  { id: "D-30~39",   label: "D-30~39",   from: 39,  to: 30 },
  { id: "D-20~29",   label: "D-20~29",   from: 29,  to: 20 },
  { id: "D-10~19",   label: "D-10~19",   from: 19,  to: 10 },
  { id: "D-0~9",     label: "D-0~9",     from: 9,   to: 0 }
];

/* ---------- 소스 데이터 (리서치 결과가 들어갈 자리) ---------- */
var SOURCES = [
  { bucket: "D-130~139", date: "2018-10-26", title: "임신 20주 정밀초음파 성별 확인",
    content: "20주 정밀초음파에서 아기 성별을 확인하고, 초음파 사진 속 아기의 모습을 담은 글.",
    url: "https://brunch.co.kr/@chemie/26", source: "블로그" },
  { bucket: "D-130~139", date: "2026-05-25", title: "20w6d 초음파",
    content: "20주 6일차 초음파 사진을 공유한 인스타그램 포스트.",
    url: "https://www.instagram.com/p/DYv5EArk9oI/", source: "인스타그램" },
  { bucket: "D-130~139", date: "2026-08-20", title: "20주 검진·태동",
    content: "20주 검진을 마치고 태동을 느끼기 시작한 임산부의 인스타그램 기록.",
    url: "https://www.instagram.com/p/DcPfzoHE0rX/", source: "인스타그램" },
  { bucket: "D-130~139", date: "2026-10-07", title: "20주 정밀초음파 후기",
    content: "20주 정밀초음파 사진을 공유하며 아기의 성장 소식을 전하는 인스타그램 포스트.",
    url: "https://www.instagram.com/p/DeNCqGVBkFy/", source: "인스타그램" },
  { bucket: "D-130~139", date: "2026-10-24", title: "21주차 태동 느끼는 시기: 초산맘, 경산맘별 태동 시작 주수와 빈도, 강도",
    content: "초산맘과 경산맘의 태동 시작 시기 차이와 21주차 태동의 빈도·강도를 정리한 글.",
    url: "https://mureokcal.com/posts/fetal-movement-21-weeks", source: "블로그" },
  { bucket: "D-130~139", date: "날짜 미상", title: "우리 아기 첫 태동은 언제? 첫 태동 시기와 느낌",
    content: "20주 후반, 아빠가 배에 손을 올리면 아기가 통통 차서 대답하는 첫 태동의 순간.",
    url: "https://luna-seizetheday.tistory.com/16", source: "블로그" },
  { bucket: "D-130~139", date: "날짜 미상", title: "22화 21주, 정밀초음파와 태동",
    content: "21주 정밀초음파에서 손가락·발가락을 확인하고, 엄마가 가장 잘 느끼는 태동의 시기.",
    url: "https://brunch.co.kr/@cae5470c029d444/26", source: "블로그" },
  { bucket: "D-130~139", date: "날짜 미상", title: "태동은 언제부터? 첫 태동 시기와 느낌, 태동 체크법",
    content: "첫 태동이 느껴지는 시기와 느낌, 태동을 세는 방법까지 정리한 임신 일기.",
    url: "https://somdal.tistory.com/24", source: "블로그" },
  { bucket: "D-130~139", date: "날짜 미상", title: "임신 20주 정밀초음파 후기",
    content: "20주 정밀초음파 검진에서 아기의 장기와 성장 상태를 꼼꼼히 확인한 후기.",
    url: "http://chemistyworld.tistory.com/1428?category=1065105", source: "블로그" },
  { bucket: "D-130~139", date: "날짜 미상", title: "20주 정밀초음파 보러갔어요",
    content: "20주 정밀초음파를 보러 간 날, 아기의 모습을 화면으로 확인한 엄마의 설렘.",
    url: "https://babybilly.co/ko/community/detail/bedong/449393", source: "블로그" },
  { bucket: "D-120~129", date: "2025-01-08", title: "남편의 첫 태동 기다리기",
    content: "남편이 배에 손을 올리고 첫 태동을 기다리는 설레는 순간을 담은 릴스.",
    url: "https://www.instagram.com/reel/DEkGp0nyiIB/", source: "인스타그램" },
  { bucket: "D-120~129", date: "2025-01-10", title: "아빠의 태담, 동화책 읽어주는 아빠",
    content: "아빠가 배에 대고 동화책을 읽어주자 아기가 반응하는 태담 릴스.",
    url: "https://www.instagram.com/reel/DEo2jy1yH4k/", source: "인스타그램" },
  { bucket: "D-120~129", date: "2026-11-03", title: "후쿠오카 태교여행 21~24주 후기",
    content: "21~24주에 다녀온 후쿠오카 태교여행 후기. 배가 불러온 상태에서 다닌 여행의 생생한 기록.",
    url: "https://blog.naver.com/787957/224464067037", source: "블로그" },
  { bucket: "D-120~129", date: "2026-12-04", title: "배 속 토실이의 첫 인사",
    content: "아빠가 배에 귀를 대자 토실이가 통통 두 번 차서 대답해요. 아빠와 토실이의 첫 인사.",
    url: "", source: "창작" },
  { bucket: "D-120~129", date: "2026-12-05", title: "동화책 읽어주는 아빠 목소리",
    content: "아빠가 매일 밤 동화책을 읽어주자 토실이가 발차기로 리듬을 맞춰요.",
    url: "", source: "창작" },
  { bucket: "D-120~129", date: "2026-12-07", title: "후쿠오카행 비행기, 엄마 뱃속의 토실이",
    content: "태교여행 비행기에서 엔진 소리에 토실이가 깜짝 놀라 움직여요.",
    url: "", source: "창작" },
  { bucket: "D-120~129", date: "2026-12-09", title: "22주, 엄마의 배가 볼록",
    content: "엄마 배가 볼록해지자 토실이는 좁아진 방에서 몸을 웅크려요.",
    url: "", source: "창작" },
  { bucket: "D-120~129", date: "2026-12-11", title: "밤 10시, 토실이의 운동 시간",
    content: "엄마가 눕자 토실이가 신나게 헤엄치기 시작해요. 토실이의 운동 시간은 밤 10시.",
    url: "", source: "창작" },
  { bucket: "D-120~129", date: "2026-12-13", title: "아빠 손바닥 위의 작은 발차기",
    content: "아빠 손바닥에 전해지는 작은 발차기에 아빠가 웃음을 터뜨려요.",
    url: "", source: "창작" },
  { bucket: "D-120~129", date: "날짜 미상", title: "아빠 목소리에 반응하는 태교",
    content: "아빠 목소리에 아기가 반응하는 태교 이야기. 아빠의 목소리를 듣고 배 속에서 움직이는 아기.",
    url: "https://v.daum.net/v/A22cBGXveS?f=p", source: "블로그" },
  { bucket: "D-110~119", date: "2026-11-15", title: "24주 태동이 활발해졌어요",
    content: "24주가 되자 태동이 훨씬 활발해졌다는 엄마의 기록. 밤마다 느껴지는 움직임.",
    url: "https://babybilly.co/ko/community/detail/bedong/580872", source: "블로그" },
  { bucket: "D-110~119", date: "2026-12-14", title: "24주, 토실이의 딸꾹질",
    content: "배 속에서 규칙적으로 톡톡 울리는 딸꾹질에 엄마가 웃어요. 토실이의 첫 딸꾹질.",
    url: "", source: "창작" },
  { bucket: "D-110~119", date: "2026-12-16", title: "정밀초음파, 얼굴을 가린 토실이",
    content: "초음파에서 손으로 얼굴을 가린 토실이, 의사 선생님이 웃어요. 토실이의 부끄럼 타는 모습.",
    url: "", source: "창작" },
  { bucket: "D-110~119", date: "2026-12-18", title: "엄마의 간식 시간, 토실이도 신나요",
    content: "엄마가 달콤한 간식을 먹자 토실이가 신나게 움직여요. 달콤한 건 토실이도 좋아해요.",
    url: "", source: "창작" },
  { bucket: "D-110~119", date: "2026-12-20", title: "아빠와 토실이의 첫 대화",
    content: "아빠가 배에 대고 \"토실아, 아빠야\" 하자 발차기로 답해요. 아빠와 토실이의 첫 대화.",
    url: "", source: "창작" },
  { bucket: "D-110~119", date: "2026-12-22", title: "크리스마스 전야, 배 속의 작은 선물",
    content: "크리스마스 전날 밤, 토실이가 엄마 배를 통통 두드려요. 토실이가 보내는 크리스마스 선물.",
    url: "", source: "창작" },
  { bucket: "D-110~119", date: "날짜 미상", title: "후쿠오카 숙소 23주 태교여행",
    content: "23주에 다녀온 후쿠오카 태교여행, 숙소에서의 편안한 휴식과 태교의 시간.",
    url: "https://blog.naver.com/daystar604/224425062445", source: "블로그" },
  { bucket: "D-110~119", date: "날짜 미상", title: "임신 23주 1일 일기",
    content: "23주 1일차 임신 일기. 하루하루 커지는 배와 아기의 소식을 담은 기록.",
    url: "https://foliagebrn.tistory.com/130?category=939015", source: "블로그" },
  { bucket: "D-110~119", date: "날짜 미상", title: "23주 6일 귀여운 태동",
    content: "23주 6일, 귀엽게 느껴지는 태동. 배 속에서 움직이는 아기의 존재감.",
    url: "https://foliagebrn.tistory.com/133?category=939015", source: "블로그" },
  { bucket: "D-110~119", date: "날짜 미상", title: "임신 24주 일기",
    content: "임신 24주차 일기. 6개월에 접어든 임신 생활의 소소한 기록.",
    url: "https://tysistory.tistory.com/entry/%EC%9E%84%EC%8B%A0-24%EC%A3%BC", source: "블로그" },
  { bucket: "D-100~109", date: "2021-11-23", title: "임신 26주 임산부 임당검사(정상수치) 태동 배크기 입체 초음파",
    content: "26주 임당검사에서 119로 통과! 입체초음파에서 얼굴을 가리는 아기, 오동통한 입술이 귀여운 순간.",
    url: "https://dduddumam.tistory.com/entry/%EC%9E%84%EC%8B%A0-26%EC%A3%BC-%EC%9E%84%EC%82%B0%EB%B6%80-%EC%9E%84%EB%8B%B9%EA%B2%80%EC%82%AC%EC%A0%95%EC%83%81%EC%88%98%EC%B9%98-%ED%83%9C%EB%8F%99-%EB%B0%B0%ED%81%AC%EA%B8%B0-%EC%9E%85%EC%B2%B4-%EC%B4%88%EC%9D%8C%ED%8C%8C", source: "블로그" },
  { bucket: "D-100~109", date: "2025-09-16", title: "25주 태동",
    content: "25주차 태동 릴스. 배 위로 보이는 움직임까지, 점점 강해지는 태동.",
    url: "https://www.instagram.com/reel/DOqZ_SEAWHp/", source: "인스타그램" },
  { bucket: "D-100~109", date: "2026-12-25", title: "성탄절 아침, 토실이의 발차기 선물",
    content: "크리스마스 아침, 토실이가 쿵쿵 차며 엄마를 깨워요. 토실이가 보내는 성탄 선물.",
    url: "", source: "창작" },
  { bucket: "D-100~109", date: "2026-12-27", title: "임당검사, 오렌지 주스 마시는 토실이",
    content: "엄마가 단 오렌지 음료를 마시자 토실이가 깜짝 놀라 움직여요.",
    url: "", source: "창작" },
  { bucket: "D-100~109", date: "2026-12-29", title: "26주, 눈을 뜬 토실이",
    content: "토실이가 처음으로 눈을 뜨고 배 속의 빛을 느껴요.",
    url: "", source: "창작" },
  { bucket: "D-100~109", date: "2026-12-31", title: "새해 전날 밤, 배 속 카운트다운",
    content: "새해가 되자 토실이가 발차기로 새해를 축하해요. 배 속 카운트다운.",
    url: "", source: "창작" },
  { bucket: "D-100~109", date: "2027-01-02", title: "입체초음파, 토실이의 첫 얼굴",
    content: "입체초음파에서 토실이의 오동통한 입술이 보여요. 엄마 아빠가 누구 닮았나 한참 들여다봐요.",
    url: "", source: "창작" },
  { bucket: "D-100~109", date: "날짜 미상", title: "태동별 아기 움직임 해석: 엄마만 아는 우리 아기의 이야기 시기별 완벽 가이드",
    content: "시기별 태동의 의미와 아기 움직임 해석법. 엄마만 아는 아기의 신호를 읽는 가이드.",
    url: "http://transcendentgaze.tistory.com/entry/%ED%83%9C%EB%8F%99%EB%B3%84-%EC%95%84%EC%9D%B4-%EC%9B%80%EC%A7%81%EC%9E%84-%ED%95%B4%EC%84%9D-%EC%97%84%EB%A7%88%EB%A7%8C-%EC%95%84%EB%8A%94-%EC%9A%B0%EB%A6%AC-%EC%95%84%EA%B8%B0%EC%9D%98-%EC%9D%B4%EC%95%BC%EA%B8%B0-%EC%8B%9C%EA%B8%B0%EB%B3%84-%EC%99%84%EB%B2%BD-%EA%B0%80%EC%9D%B4%EB%93%9C", source: "블로그" },
  { bucket: "D-100~109", date: "날짜 미상", title: "태동 시기·태동 검사 가이드",
    content: "태동이 느껴지는 시기와 태동 검사에 대해 정리한 가이드. 주수별 태동의 변화.",
    url: "https://kids.mustarddata.com/guide/fetal-movement/", source: "블로그" },
  { bucket: "D-100~109", date: "날짜 미상", title: "임신 주차별 증상, 1주부터 40주까지 주차별 태아 발달과 검사",
    content: "1주부터 40주까지 주차별 태아 발달과 검사, 증상을 한곳에 모은 목록. 25주 뇌 발달, 26주 눈 뜨는 시기가 담겨 있어요.",
    url: "https://www.yugacrew.com/crewletter/pregnancy-week-by-week-symptoms", source: "블로그" },
  { bucket: "D-90~99", date: "2025-11-13", title: "임당검사 임신성 당뇨 검사 후기 2025 최신 가이드",
    content: "임신성 당뇨 검사 후기와 최신 가이드. 오렌지맛 음료를 마시고 혈당을 재는 임당검사의 전 과정.",
    url: "https://familytripdiary.tistory.com/entry/%F0%9F%A9%B8-%EC%9E%84%EB%8B%B9%EA%B2%80%EC%82%AC%EC%9E%84%EC%8B%A0%EC%84%B1-%EB%8B%B9%EB%87%A8-%EA%B2%80%EC%82%AC-%ED%9B%84%EA%B8%B0-2025-%EC%B5%9C%EC%8B%A0-%EA%B0%80%EC%9D%B4%EB%93%9C", source: "블로그" },
  { bucket: "D-90~99", date: "2025-12-08", title: "임당 26주 후기",
    content: "26주 임당검사 후기. 검사 전 긴장과 결과를 기다리는 마음이 담긴 글.",
    url: "https://pandarank.net/contents/6936c65d59c86bbef1b40934", source: "블로그" },
  { bucket: "D-90~99", date: "2025-12-30", title: "[임신일기#15] 임신 중기 태동은 언제 느낄까? 첫 태동 시기와 느낌 알아보기",
    content: "16주 3일에 첫 태동을 느낀 초산맘의 기록. 가스 움직이는 느낌, 물고기 헤엄치는 느낌 같은 첫 태동의 표현들.",
    url: "https://newsunny.tistory.com/34", source: "블로그" },
  { bucket: "D-90~99", date: "2026-10-29", title: "임당 161 재검 후기",
    content: "임당 수치 161로 재검을 받게 된 후기. 재검을 앞두고 긴장하는 엄마의 솔직한 기록.",
    url: "https://blog.naver.com/dlsk1012/224457633566", source: "블로그" },
  { bucket: "D-90~99", date: "2026-11-30", title: "임신 중기 증상 (14~27주) — 태동 시기와 몸의 변화",
    content: "임신 중기 주차별 변화와 태동 시작 시기, 26~27주 눈을 뜨는 아기와 임당검사 시기를 정리한 글.",
    url: "https://expectant.ephseed.com/symptoms/second-trimester", source: "블로그" },
  { bucket: "D-90~99", date: "2027-01-04", title: "27주, 토실이의 귀가 열렸어요",
    content: "아빠 목소리가 더 또렷하게 들리자 토실이가 귀를 쫑긋 세워요.",
    url: "", source: "창작" },
  { bucket: "D-90~99", date: "2027-01-06", title: "임당검사 통과, 토실이의 안도",
    content: "엄마의 임당검사 통과 소식에 토실이가 배 속에서 춤을 춰요.",
    url: "", source: "창작" },
  { bucket: "D-90~99", date: "2027-01-09", title: "숨이 차는 엄마, 토실이의 자리 싸움",
    content: "커진 토실이 때문에 엄마가 숨이 차오르자 토실이가 자리를 양보해요.",
    url: "", source: "창작" },
  { bucket: "D-90~99", date: "2027-01-11", title: "아빠의 동화책, 토실이의 자장가",
    content: "아빠의 동화책 목소리가 토실이의 자장가가 돼요. 매일 밤 들려주는 아빠 목소리.",
    url: "", source: "창작" },
  { bucket: "D-90~99", date: "날짜 미상", title: "태동 느끼는 시기 언제부터인지 궁금하시죠?^^ - 임신 주수별 태동 변화",
    content: "16~20주 첫 태동부터 21~27주 활발한 태동까지, 주수별 태동 변화를 정리한 글.",
    url: "https://chochochoi.tistory.com/136", source: "블로그" },
  { bucket: "D-80~89", date: "2024-05-18", title: "비수축검사 (NST) : 태아의 건강을 살펴보는 안전하고 간편한 방법",
    content: "28주 이후 받는 NST 검사. 배에 벨트를 두르고 20~30분, 아기가 움직일 때 심박수가 오르는지 확인하는 검사.",
    url: "https://bigcircle02.tistory.com/entry/%EB%B9%84%EC%88%98%EC%B6%95%EA%B2%80%EC%82%AC-NST-%ED%83%9C%EC%95%84%EC%9D%98-%EA%B1%B4%EA%B0%95%EC%9D%84-%EC%82%B4%ED%8E%B4%EB%B3%B4%EB%8A%94-%EC%95%88%EC%A0%84%ED%95%98%EA%B3%A0-%EA%B0%84%ED%8E%B8%ED%95%9C-%EB%B0%A9%EB%B2%95", source: "블로그" },
  { bucket: "D-80~89", date: "2026-01-13", title: "28주 임신 업데이트",
    content: "28주 임신 업데이트 릴스. 후기에 접어든 임산부의 배와 근황.",
    url: "https://www.instagram.com/reel/DTbwmVqD8g3/", source: "인스타그램" },
  { bucket: "D-80~89", date: "2026-08-31", title: "태동검사 그래프 보는 순서 — 비수축검사 하는 이유와 걸리는 시간",
    content: "태동검사(비수축검사, NST)는 아기가 움직일 때 심박수가 오르는지 보는 검사. 32주 이후부터 받는 이유와 그래프 읽는 법.",
    url: "https://expectant.ephseed.com/guide/birth/fetal-monitoring", source: "블로그" },
  { bucket: "D-80~89", date: "2026-10-24", title: "임신 28주 수면",
    content: "28주차 임산부의 수면 이야기. 왼쪽으로 자는 자세와 밤마다 깨는 잠에 대한 기록.",
    url: "https://v.daum.net/v/20261024130519917", source: "블로그" },
  { bucket: "D-80~89", date: "2026-11-26", title: "임신 중 불면, 왼 쪽으로만 자야 한다는 말에 밤마다 자세를 확인하며 잠드는 자세 연구가 말해주는 것과 확인을 내려놓는 법",
    content: "왼쪽으로만 자야 한다는 말에 밤마다 자세를 확인하며 잠 못 드는 임산부의 이야기. 28주 이후 수면 자세에 대한 글.",
    url: "https://mom.dongjedang.com/blog/%EC%9E%84%EC%8B%A0-%EC%A4%91-%EB%B6%88%EB%A9%B4-%EC%99%BC%EC%AA%BD%EC%9C%BC%EB%A1%9C%EB%A7%8C-%EC%9E%90%EC%95%BC-%ED%95%9C%EB%8B%A4%EB%8A%94-%EB%A7%90%EC%97%90-%EB%B0%A4%EB%A7%88%EB%8B%A4-%EC%9E%90%EC%84%B8%EB%A5%BC-%ED%99%95%EC%9D%B8%ED%95%98%EB%A9%B4-%EA%B9%AC%EB%8B%A4%EB%A9%B4-%EC%9E%A0%EB%93%9C%EB%8A%94-%EC%9E%90%EC%84%B8-%EC%97%B0%EA%B5%AC%EA%B0%80-%EB%A7%90%ED%95%B4-%EC%A3%BC%EB%8A%94-%EA%B2%83%EA%B3%BC-%ED%99%95%EC%9D%B8%EC%9D%84-%EB%82%B4%EB%A0%A4%EB%86%93%EB%8A%94-%EB%B2%95-%EC%82%B0%EB%B6%80%EC%9D%B8%EA%B3%BC%EA%B0%80-%EB%A8%BC%EC%A0%80%EC%9D%B8-%EC%8B%A0%ED%98%B8-1795646545243/", source: "블로그" },
  { bucket: "D-80~89", date: "2027-01-14", title: "28주, 후기의 시작",
    content: "임신 후기가 시작되자 토실이가 더 힘차게 발차기를 해요. 후기의 시작을 알리는 토실이.",
    url: "", source: "창작" },
  { bucket: "D-80~89", date: "2027-01-16", title: "태동검사, 토실이의 심장박동",
    content: "배에 벨트를 두르자 토실이의 심장 소리가 모니터에 울려요. 쿵쿵, 건강한 토실이의 심장.",
    url: "", source: "창작" },
  { bucket: "D-80~89", date: "2027-01-18", title: "왼쪽으로만 자는 엄마",
    content: "엄마가 왼쪽으로 누워 자자 토실이가 편안하게 잠들어요. 엄마의 왼쪽은 토실이의 안식처.",
    url: "", source: "창작" },
  { bucket: "D-80~89", date: "2027-01-20", title: "밤마다 깨는 엄마와 토실이",
    content: "밤마다 잠에서 깨는 엄마 곁에서 토실이도 눈을 떠요. 밤샘하는 엄마와 토실이.",
    url: "", source: "창작" },
  { bucket: "D-80~89", date: "2027-01-22", title: "28주, 토실이의 눈이 떠졌어요",
    content: "토실이가 눈을 뜨고 배 속으로 스며드는 빛을 느껴요. 세상의 첫 빛.",
    url: "", source: "창작" },
  { bucket: "D-70~79", date: "2024-12-27", title: "30주 태동",
    content: "30주차 태동 릴스. 강해진 태동이 배 위로 보일 정도인 막달의 움직임.",
    url: "https://www.instagram.com/reel/DEECPVwMSVZ/", source: "인스타그램" },
  { bucket: "D-70~79", date: "2025-01-11", title: "29주부터 출산까지 검진 정리",
    content: "29주부터 출산까지의 검진 일정을 정리한 인스타그램 포스트. 3D 초음파와 태동검사까지.",
    url: "https://www.instagram.com/p/DEq7yY9Ttil/", source: "인스타그램" },
  { bucket: "D-70~79", date: "2026-11-30", title: "임신 막달 증상 (28~40주) — 가진통과 출산 신호 구별법",
    content: "28~30주 눈을 뜨고 빛에 반응하는 아기, 숨참과 부종, 가진통과 진진통을 구별하는 5-1-1 규칙까지.",
    url: "https://expectant.ephseed.com/symptoms/third-trimester", source: "블로그" },
  { bucket: "D-70~79", date: "2027-01-24", title: "29주, 토실이의 딸꾹질 콘서트",
    content: "하루 서너 번 찾아오는 딸꾹질에 엄마가 토실이의 리듬을 느껴요.",
    url: "", source: "창작" },
  { bucket: "D-70~79", date: "2027-01-26", title: "아기용품 쇼핑, 토실이의 첫 옷",
    content: "엄마가 토실이의 첫 옷을 고르자 배 속에서 토실이가 신나게 움직여요.",
    url: "", source: "창작" },
  { bucket: "D-70~79", date: "2027-01-28", title: "30주 검진, 머리숱 많은 토실이",
    content: "초음파에서 머리숱이 많다는 말에 엄마 아빠가 웃어요. 토실이의 풍성한 머리숱.",
    url: "", source: "창작" },
  { bucket: "D-70~79", date: "2027-01-30", title: "가진통, 토실이의 연습",
    content: "배가 단단해지는 가진통에 토실이가 출산 연습을 시작해요.",
    url: "", source: "창작" },
  { bucket: "D-70~79", date: "2027-02-01", title: "설날, 배 속 토실이의 세뱃돈",
    content: "설날 아침, 토실이가 발차기로 세배를 해요. 배 속 토실이의 첫 세배.",
    url: "", source: "창작" },
  { bucket: "D-70~79", date: "날짜 미상", title: "출산 전 육아용품 준비 28~32주",
    content: "28~32주에 준비하는 육아용품 리스트. 출산 전에 사둘 것과 나중에 살 것을 나눈 준비 기록.",
    url: "https://blog.naver.com/has2chan_bubu/224386097898", source: "블로그" },
  { bucket: "D-70~79", date: "날짜 미상", title: "Preparing for life after Birth: Week 29-30",
    content: "29~30주, 출산 후의 삶을 준비하는 시기. 아기의 빠른 성장과 뇌 발달, 가진통과 출산 준비를 다룬 글.",
    url: "https://www.mamasandpapas.ie/blogs/advice-guidance/preparing-for-life-after-birth-week-29-30", source: "블로그" },
  { bucket: "D-60~69", date: "2025-03-01", title: "임신 30주, 이제 막달을 향해 가는 예비엄마가 알아야 할 모든 것",
    content: "30주 태아 발달과 엄마 몸의 변화, 철분·칼슘 식단, 조산 징후와 출산 준비 체크리스트까지.",
    url: "https://purejade.tistory.com/entry/%EC%9E%84%EC%8B%A0-30%EC%A3%BC-%EC%9D%B4%EC%A0%9C-%EB%A7%89%EB%8B%AC%EC%9D%84-%ED%96%A5%ED%95%B4-%EA%B0%80%EB%8A%94-%EC%98%88%EB%B9%84%EC%97%84%EB%A7%88%EA%B0%80-%EC%95%8C%EC%95%84%EC%95%BC-%ED%95%A0-%EB%AA%A8%EB%93%A0-%EA%B2%83", source: "블로그" },
  { bucket: "D-60~69", date: "2027-02-03", title: "31주, 토실이의 자리 잡기",
    content: "토실이가 머리를 아래로 돌려 출산 자세를 잡아요. 토실이의 첫 자리 잡기.",
    url: "", source: "창작" },
  { bucket: "D-60~69", date: "2027-02-05", title: "엄마의 철분제, 토실이의 에너지",
    content: "엄마가 철분제를 먹자 토실이가 더 힘차게 움직여요. 철분제는 토실이의 에너지 드링크.",
    url: "", source: "창작" },
  { bucket: "D-60~69", date: "2027-02-07", title: "아빠의 손길, 토실이의 대답",
    content: "아빠가 배를 쓰다듬으면 토실이가 그 자리로 다가와요. 손길에 반응하는 토실이.",
    url: "", source: "창작" },
  { bucket: "D-60~69", date: "2027-02-09", title: "30주, 토실이의 첫 꿈",
    content: "배 속에서 토실이가 엄마 목소리를 들으며 꿈을 꿔요. 토실이의 첫 꿈은 엄마 목소리.",
    url: "", source: "창작" },
  { bucket: "D-60~69", date: "2027-02-11", title: "출산휴가 시작, 엄마와 토실이의 준비",
    content: "엄마의 출산휴가가 시작되자 토실이가 설레요. 이제 엄마와 단둘이 보내는 시간.",
    url: "", source: "창작" },
  { bucket: "D-60~69", date: "날짜 미상", title: "신생아 용품: 출산 전에 살 것 vs 출산 후에 살 것",
    content: "신생아 용품을 출산 전에 살 것과 후에 살 것으로 나눈 체크리스트. 30주 전후 준비 가이드.",
    url: "https://baby.smithlab.co.kr/posts/parenting/newborn-baby-items-buy-before-birth-vs-after-checklist/", source: "블로그" },
  { bucket: "D-60~69", date: "날짜 미상", title: "태동 느끼는 시기 : 임신 중 아기의 움직임을 이해하는 방법",
    content: "28~30주 양수가 가장 많아 태동을 확실히 강하게 느끼는 시기. 태아의 회전과 발차기가 보이는 때.",
    url: "https://feelsinfo.tistory.com/entry/%ED%83%9C%EB%8F%99-%EB%8A%90%EB%81%BC%EB%8A%94-%EC%8B%9C%EA%B8%B0-%EC%9E%84%EC%8B%A0-%EC%A4%91-%EC%95%84%EA%B8%B0%EC%9D%98-%EC%9B%80%EC%A7%81%EC%9E%84%EC%9D%84-%EC%9D%B4%ED%95%B4%ED%95%98%EB%8A%94-%EB%B0%A9%EB%B2%95", source: "블로그" },
  { bucket: "D-60~69", date: "날짜 미상", title: "10화 태교 일기",
    content: "30주 1일 태아 딸꾹질, 30주 3일 정기검진과 철분 수치, 31주 산전우울증까지 담은 태교 일기.",
    url: "https://brunch.co.kr/@usualtales/24", source: "블로그" },
  { bucket: "D-60~69", date: "날짜 미상", title: "[산모일기] 임신 31주+3 / 임신 8개월 증상 / 몸무게 / 배크기 / 태동",
    content: "31주 3일, 8개월 임산부의 증상과 태동. 배가 단단해지고 전방위로 돌아다니는 태동을 느끼는 시기.",
    url: "https://imaudrey.tistory.com/40", source: "블로그" },
  { bucket: "D-50~59", date: "2026-06-15", title: "32주 역아",
    content: "32주에 역아라는 말을 들은 임산부의 기록. 아기가 돌아오기를 바라는 마음.",
    url: "https://www.sanmonote.com/77", source: "블로그" },
  { bucket: "D-50~59", date: "2027-02-13", title: "32주, 토실이의 몸무게 1.7kg",
    content: "토실이가 1.7kg이 되자 엄마 배가 더 무거워져요. 토실이의 쑥쑥 성장기.",
    url: "", source: "창작" },
  { bucket: "D-50~59", date: "2027-02-15", title: "역아 걱정, 토실이의 회전",
    content: "역아라는 말에 엄마가 걱정하자 토실이가 몸을 돌려봐요. 토실이의 빙글빙글 회전.",
    url: "", source: "창작" },
  { bucket: "D-50~59", date: "2027-02-17", title: "출산가방 리스트, 토실이의 짐",
    content: "엄마가 출산가방 리스트를 적자 토실이가 자기 짐을 챙겨요. 배냇저고리, 속싸개, 기저귀.",
    url: "", source: "창작" },
  { bucket: "D-50~59", date: "2027-02-19", title: "태동검사, 토실이의 심장 소리",
    content: "태동검사에서 토실이의 심장 소리가 힘차게 울려요. 쿵쿵, 건강한 토실이.",
    url: "", source: "창작" },
  { bucket: "D-50~59", date: "2027-02-20", title: "엄마의 부종, 토실이의 위로",
    content: "발이 부은 엄마를 토실이가 발차기로 위로해요. 토실이의 작은 위로.",
    url: "", source: "창작" },
  { bucket: "D-50~59", date: "2027-02-21", title: "32주, 토실이의 폐 연습",
    content: "토실이가 양수를 들이마시며 숨쉬기 연습을 해요. 세상에 나올 준비.",
    url: "", source: "창작" },
  { bucket: "D-50~59", date: "날짜 미상", title: "임신 32주 가이드",
    content: "32주 태아 발달과 엄마 몸의 변화, 태동과 태동검사에 대해 정리한 주수별 가이드.",
    url: "https://www.yugacrew.com/crewletter/pregnancy-week-32-guide", source: "블로그" },
  { bucket: "D-50~59", date: "날짜 미상", title: "출산 준비 끝판왕! 임박한 순간까지 완벽하게 준비하는 법",
    content: "출산가방은 32~34주에 준비, 막달 산전검사와 NST, 진진통과 가진통 구별법까지 총망라한 가이드.",
    url: "https://25momdiary.tistory.com/28", source: "블로그" },
  { bucket: "D-50~59", date: "날짜 미상", title: "임신 주수별 배크기·몸무게·증상·검사",
    content: "4주부터 40주까지 주수별 태아 크기와 증상, 검사를 정리한 가이드. 32주 태동·태동검사, 33주 출산가방·치골 통증.",
    url: "https://www.momtem.com/pregnancy", source: "블로그" },
  { bucket: "D-40~49", date: "2025-01-17", title: "출산가방 체크리스트",
    content: "출산가방에 꼭 챙겨야 할 물품들을 정리한 인스타그램 체크리스트 포스트.",
    url: "https://www.instagram.com/p/DE7A-kxPGin/", source: "인스타그램" },
  { bucket: "D-40~49", date: "2025-02-20", title: "8개월 임산부",
    content: "8개월 임산부의 일상을 담은 인스타그램 릴스. 무거워진 배와 막달의 하루.",
    url: "https://www.instagram.com/reel/DGRmrcxS15X/", source: "인스타그램" },
  { bucket: "D-40~49", date: "2025-09-06", title: "출산가방",
    content: "출산가방을 공개한 인스타그램 릴스. 가방 속에 들어간 물품들을 하나씩 소개해요.",
    url: "https://www.instagram.com/reel/DOQnovPCcZH/", source: "인스타그램" },
  { bucket: "D-40~49", date: "2026-03-07", title: "출산가방",
    content: "출산가방 준비 과정을 담은 인스타그램 릴스.",
    url: "https://www.instagram.com/reel/DVlLsq2kejd/", source: "인스타그램" },
  { bucket: "D-40~49", date: "2026-09-20", title: "출산가방 둘째",
    content: "둘째 출산가방을 싸는 인스타그램 릴스. 첫째 때와 달라진 준비물들.",
    url: "https://www.instagram.com/reel/DdghoeLhelt/", source: "인스타그램" },
  { bucket: "D-40~49", date: "2026-12-03", title: "출산가방 체크리스트",
    content: "출산가방 체크리스트를 공유한 인스타그램 포스트. 병원 가방과 조리원 가방을 나눈 리스트.",
    url: "https://www.instagram.com/p/DgebF5AEotP/", source: "인스타그램" },
  { bucket: "D-40~49", date: "2027-02-24", title: "33주, 출산가방을 싸는 엄마",
    content: "엄마가 출산가방을 싸자 토실이가 가방 속으로 들어가고 싶어 해요.",
    url: "", source: "창작" },
  { bucket: "D-40~49", date: "2027-03-01", title: "34주, 토실이의 밑빠짐",
    content: "토실이가 골반으로 내려가자 엄마가 숨쉬기가 편해져요. 밑빠짐의 순간.",
    url: "", source: "창작" },
  { bucket: "D-40~49", date: "날짜 미상", title: "미니멀 출산가방",
    content: "꼭 필요한 것만 담은 미니멀 출산가방 리스트. 가볍게, 실속 있게 챙기는 출산가방.",
    url: "https://blog.naver.com/jmgckbj/224441643098", source: "블로그" },
  { bucket: "D-40~49", date: "날짜 미상", title: "출산가방",
    content: "출산가방 준비물과 챙길 것들을 정리한 기사. 병원 입원부터 조리원까지.",
    url: "https://www.edaily.co.kr/News/Read?newsId=01407126635802440&mediaCodeNo=257", source: "블로그" },
  { bucket: "D-30~39", date: "2026-03-22", title: "35주 5일",
    content: "35주 5일차 임산부의 인스타그램 릴스. 막달의 배와 태동.",
    url: "https://www.instagram.com/reel/DWMOFLXkY2p/", source: "인스타그램" },
  { bucket: "D-30~39", date: "2026-11-14", title: "막달증상",
    content: "막달에 찾아오는 증상들을 정리한 블로그 글. 밑빠짐, 잦은 소변, 불면까지.",
    url: "https://blog.naver.com/80milk/224460663037", source: "블로그" },
  { bucket: "D-30~39", date: "2027-03-05", title: "35주, 토실이의 코막힘",
    content: "엄마가 코가 막혀 잠을 못 자자 토실이도 함께 깨어 있어요.",
    url: "", source: "창작" },
  { bucket: "D-30~39", date: "2027-03-07", title: "막달의 불면, 토실이의 밤샘",
    content: "밤마다 뒤척이는 엄마 곁에서 토실이가 발차기로 응원해요.",
    url: "", source: "창작" },
  { bucket: "D-30~39", date: "2027-03-09", title: "출산가방 완성, 토실이의 설렘",
    content: "출산가방이 현관에 놓이자 토실이가 나갈 준비를 해요. 설레는 토실이.",
    url: "", source: "창작" },
  { bucket: "D-30~39", date: "2027-03-10", title: "35주 검진, 토실이 2.5kg",
    content: "토실이가 2.5kg이 되자 엄마 아빠가 뿌듯해해요. 쑥쑥 크는 토실이.",
    url: "", source: "창작" },
  { bucket: "D-30~39", date: "2027-03-12", title: "엄마의 잇몸 출혈, 토실이의 걱정",
    content: "엄마가 양치하다 잇몸이 아프자 토실이가 조용히 있어요. 엄마를 걱정하는 토실이.",
    url: "", source: "창작" },
  { bucket: "D-30~39", date: "2027-03-13", title: "막달의 잦은 소변, 토실이의 자리",
    content: "토실이가 방광을 누르자 엄마가 밤마다 화장실에 가요. 토실이의 자리 싸움.",
    url: "", source: "창작" },
  { bucket: "D-30~39", date: "날짜 미상", title: "출산가방 싸기",
    content: "출산가방을 싸는 과정을 기록한 노션 페이지. 병원 가방과 조리원 가방 리스트.",
    url: "https://tarry-adapter-f12.notion.site/6-37c0c03ab5a280c0b3a7c5c1932a499e", source: "블로그" },
  { bucket: "D-30~39", date: "날짜 미상", title: "출산가방 싸는 시기와 준비물 체크리스트, 36주 병원·조리원 가방 목록",
    content: "출산가방은 34~36주에 싸 두고 37주부터 현관 근처에. 병원·조리원·보호자 가방 세 개로 나누는 법.",
    url: "https://baby.smithlab.co.kr/posts/parenting/hospital-bag-checklist-36-weeks/", source: "블로그" },
  { bucket: "D-20~29", date: "2025-06-26", title: "9개월 태동검사",
    content: "9개월차 태동검사 인스타그램 포스트. 검사실에서 만난 아기의 심장 소리.",
    url: "https://www.instagram.com/p/DLWWSz3pWED/", source: "인스타그램" },
  { bucket: "D-20~29", date: "2025-11-25", title: "만삭 임산부",
    content: "만삭 임산부의 일상을 담은 인스타그램 릴스. 출산을 앞둔 마지막 준비들.",
    url: "https://www.instagram.com/reel/DRepcvsgdmx/", source: "인스타그램" },
  { bucket: "D-20~29", date: "2025-12-03", title: "9개월 태동",
    content: "9개월차 태동 릴스. 만삭에 가까워진 아기의 강한 움직임.",
    url: "https://www.instagram.com/reel/DRyHyiFEnNT/", source: "인스타그램" },
  { bucket: "D-20~29", date: "2027-03-15", title: "36주, GBS 검사의 날",
    content: "엄마가 GBS 검사를 받자 토실이가 조용히 기다려요. 토실이의 조용한 응원.",
    url: "", source: "창작" },
  { bucket: "D-20~29", date: "2027-03-17", title: "만삭 진입, 토실이의 준비 완료",
    content: "37주가 되자 토실이가 언제든 나갈 준비를 마쳐요. 토실이의 출발 준비 완료.",
    url: "", source: "창작" },
  { bucket: "D-20~29", date: "2027-03-19", title: "가진통이 잦아지는 밤",
    content: "밤마다 찾아오는 가진통에 엄마가 진통 앱을 켜요. 가진통일까, 진진통일까.",
    url: "", source: "창작" },
  { bucket: "D-20~29", date: "2027-03-21", title: "엄마의 마지막 검진, 토실이의 인사",
    content: "초음파에서 토실이가 손을 흔들며 인사해요. 토실이의 마지막 검진 인사.",
    url: "", source: "창작" },
  { bucket: "D-20~29", date: "2027-03-23", title: "출산가방 현관 대기, 토실이의 출발 신호",
    content: "현관의 출산가방을 보며 토실이가 나갈 날을 세요. 토실이의 출발 신호 대기 중.",
    url: "", source: "창작" },
  { bucket: "D-20~29", date: "날짜 미상", title: "출산 임박 신호: 진진통 vs 가진통 36주 가이드",
    content: "36주 가진통과 진진통을 구별하는 가이드. 이슬, 규칙적 진통, 양막파수 세 가지 출산 신호.",
    url: "https://www.babytodak.com/blog/labor-imminent-signs-true-vs-false-contractions-36-weeks-guide", source: "블로그" },
  { bucket: "D-20~29", date: "날짜 미상", title: "임신 36주 출산·가진통·증상",
    content: "36주는 2주 간격 진찰의 마지막 주, GBS 검사와 역아 확인 시기. 아기 약 2.7kg, 폐가 거의 성숙한 때.",
    url: "https://www.momtem.com/pregnancy/36", source: "블로그" },
  { bucket: "D-10~19", date: "2025-06-24", title: "39주 4일 유도분만",
    content: "39주 4일, 유도분만을 받고 출산한 날의 기록. 출산 당일의 시간대별 후기.",
    url: "https://dailykdb.tistory.com/67?category=1283091", source: "블로그" },
  { bucket: "D-10~19", date: "2026-09-11", title: "37주 출산가방",
    content: "37주에 출산가방을 완성한 인스타그램 릴스. 현관에 놓인 가방, 언제든 출발 준비 완료.",
    url: "https://www.instagram.com/reel/DdJK1vwzrU9/", source: "인스타그램" },
  { bucket: "D-10~19", date: "2027-03-26", title: "38주, 토실이의 마지막 밤샘",
    content: "태어날 날이 가까워지자 토실이가 밤새 발차기를 해요. 토실이의 마지막 밤샘.",
    url: "", source: "창작" },
  { bucket: "D-10~19", date: "2027-03-29", title: "이슬이 비친 아침",
    content: "아침에 이슬이 비치자 엄마 아빠가 병원 갈 준비를 해요. 드디어 올 것이 왔어요.",
    url: "", source: "창작" },
  { bucket: "D-10~19", date: "2027-04-01", title: "4월 1일, 토실이의 만우절 장난",
    content: "만우절 아침, 토실이가 가진통으로 엄마를 속여요. 토실이의 만우절 장난.",
    url: "", source: "창작" },
  { bucket: "D-10~19", date: "날짜 미상", title: "출산 신호, 병원에 가야 할 때",
    content: "이슬, 규칙적 진통, 양막파수 — 병원에 가야 할 출산 신호와 5-1-1 규칙을 정리한 가이드.",
    url: "https://baby.smithlab.co.kr/posts/parenting/labor-signs-when-to-go-to-hospital/", source: "블로그" },
  { bucket: "D-10~19", date: "날짜 미상", title: "진통주기",
    content: "진통주기에 대한 글 모음. 진통 간격이 어떻게 좁아지는지, 병원 갈 타이밍은 언제인지.",
    url: "https://daminstory.com/tag/%ec%a7%84%ed%86%b5%ec%a3%bc%ea%b8%b0/", source: "블로그" },
  { bucket: "D-10~19", date: "날짜 미상", title: "39주 유도분만",
    content: "39주에 유도분만을 받은 후기. 예정일을 앞두고 유도분만을 결정하기까지의 기록.",
    url: "https://dontbeserious.tistory.com/39", source: "블로그" },
  { bucket: "D-10~19", date: "날짜 미상", title: "4kg 아기 유도분만→제왕절개",
    content: "4kg 아기, 유도분만을 시도하다 제왕절개로 출산한 후기. 다이나믹했던 출산의 기록.",
    url: "https://blog.naver.com/onezzin2/224393374078", source: "블로그" },
  { bucket: "D-10~19", date: "날짜 미상", title: "초산 유도분만 성공",
    content: "초산맘의 유도분만 성공 후기. 유도분만을 앞두고 긴장했던 마음과 출산의 순간.",
    url: "https://brunch.co.kr/@loveyoumago/23", source: "블로그" },
  { bucket: "D-0~9", date: "2017-02-03", title: "양수터짐 자연분만",
    content: "양수가 터져 시작된 자연분만 후기. 갑작스러운 양수 파수부터 출산까지의 기록.",
    url: "https://hi-brt.tistory.com/50", source: "블로그" },
  { bucket: "D-0~9", date: "2023-02-06", title: "초산 자연분만 진통부터 출산 후기(무통X 제모X 관장X)",
    content: "초산 자연분만, 진통부터 출산까지의 생생한 후기. 무통 없이 겪은 진통과 출산의 순간.",
    url: "https://qhrjsdbel.com/entry/%EC%B4%88%EC%82%B0-%EC%9E%90%EC%97%B0%EB%B6%84%EB%A7%8C-%EC%A7%84%ED%86%B5%EB%B6%80%ED%84%B0-%EC%B6%9C%EC%82%B0-%ED%9B%84%EA%B8%B0%EB%AC%B4%ED%86%B5X-%EC%A0%9C%EB%AA%A8X-%EA%B4%80%EC%9E%A5X", source: "블로그" },
  { bucket: "D-0~9", date: "2027-04-03", title: "D-9, 토실이의 마지막 준비",
    content: "토실이가 배 속에서 마지막으로 몸을 웅크려요. 나갈 준비를 마치는 토실이.",
    url: "", source: "창작" },
  { bucket: "D-0~9", date: "2027-04-05", title: "D-7, 아빠의 떨리는 손",
    content: "아빠가 배에 손을 올리자 토실이가 손바닥을 톡톡 쳐요. 떨리는 아빠의 손에 답하는 토실이.",
    url: "", source: "창작" },
  { bucket: "D-0~9", date: "2027-04-07", title: "D-5, 진통이 시작되는 밤",
    content: "밤 12시, 규칙적인 진통이 시작되자 엄마가 병원으로 향할 준비를 해요.",
    url: "", source: "창작" },
  { bucket: "D-0~9", date: "2027-04-09", title: "D-3, 양수가 터진 아침",
    content: "아침 6시, 양수가 터지자 토실이가 나갈 신호를 보내요. 드디어 D-day가 다가와요.",
    url: "", source: "창작" },
  { bucket: "D-0~9", date: "2027-04-11", title: "D-1, 토실이의 마지막 밤",
    content: "배 속에서 보내는 마지막 밤, 토실이가 엄마에게 작별 인사를 해요. 내일 만나요, 엄마.",
    url: "", source: "창작" },
  { bucket: "D-0~9", date: "2027-04-12", title: "D-day, 토실이가 태어났어요",
    content: "4월 12일, 토실이가 세상에 첫 울음을 터뜨려요. 배 속 일기의 마지막 장, 그리고 시작.",
    url: "", source: "창작" },
  { bucket: "D-0~9", date: "날짜 미상", title: "[임신 10개월] 만삭 임산부 배사진 39주 임신증상 / 자연분만 출산 후기",
    content: "39주 3일부터 40주 0일 양수가 터진 아침까지. 6시간 만에 아기를 낳은 자연분만 후기.",
    url: "https://whatalovelycat.tistory.com/entry/%EC%9E%84%EC%8B%A0-10%EA%B0%9C%EC%9B%94-%EB%A7%8C%EC%82%AD-%EC%9E%84%EC%82%B0%EB%B6%80-%EB%B0%B0%EC%82%AC%EC%A7%84-39%EC%A3%BC-%EC%9E%84%EC%8B%A0%EC%A6%9D%EC%83%81-%EB%B0%B0-%ED%81%AC%EA%B8%B0", source: "블로그" },
  { bucket: "D-0~9", date: "날짜 미상", title: "[40주 출산] 자연분만 시도하다 제왕절개로 출산",
    content: "39주 5일 이슬, 40주 0일 예정일, 새벽 진통부터 제왕절개까지. 5시 11분 복복이가 태어난 날.",
    url: "https://ppongmom.tistory.com/entry/40%EC%A3%BC-%EC%B6%9C%EC%82%B0%EC%9E%90%EC%97%B0%EB%B6%84%EB%A7%8C-%EC%8B%9C%EB%8F%84%ED%95%98%EB%8B%A4-%EC%A0%9C%EC%99%95%EC%A0%88%EA%B0%9C%EB%A1%9C-%EC%B6%9C%EC%82%B0", source: "블로그" },
];

/* ---------- 날짜 / D-day ---------- */
function dayDiff(a, b){
  var da = new Date(a.getFullYear(), a.getMonth(), a.getDate());
  var db = new Date(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.round((da - db) / 86400000);
}
function ddayToday(){ return dayDiff(BIRTH, new Date()); }
function currentBucketId(){
  var d = ddayToday();
  for (var i = 0; i < BUCKETS.length; i++){
    if (d <= BUCKETS[i].from && d >= BUCKETS[i].to) return BUCKETS[i].id;
  }
  return d > 139 ? BUCKETS[0].id : BUCKETS[BUCKETS.length - 1].id;
}
function ddayLabel(){
  var d = ddayToday();
  if (d > 0) return "D-" + d;
  if (d === 0) return "D-day";
  return "D+" + (-d);
}
function fmtDate(iso){
  if (!iso || iso === "날짜 미상") return iso || "날짜 미상";
  var p = iso.split("-");
  return p.length === 3 ? p[0] + "." + p[1] + "." + p[2] : iso;
}

/* ---------- 사용 여부 (이 기기에만 저장) ---------- */
var used = {};
try { used = JSON.parse(localStorage.getItem(LS_USED) || "{}"); } catch(e){ used = {}; }
function saveUsed(){
  try { localStorage.setItem(LS_USED, JSON.stringify(used)); } catch(e){}
}
function sourceKey(s){ return s.url || (s.date + "|" + s.title); }
function isUsed(s){ return !!used[sourceKey(s)]; }
function setUsed(s, on){
  used[sourceKey(s)] = on;
  if (!on) delete used[sourceKey(s)];
  saveUsed();
  updateUsedStat();
}

/* ---------- 렌더링 ---------- */
var activeBucket = currentBucketId();
function esc(s){
  return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
}
function badgeClass(source){
  if (source === "인스타그램") return "source__badge source__badge--insta";
  if (source === "마마톡") return "source__badge source__badge--mama";
  if (source === "창작") return "source__badge source__badge--made";
  return "source__badge";
}
function countIn(bucket){
  return SOURCES.filter(function(s){ return s.bucket === bucket; }).length;
}
function renderCats(){
  var nav = document.getElementById("cats");
  nav.innerHTML = BUCKETS.map(function(b){
    var n = countIn(b.id);
    return '<button type="button" class="cat' + (b.id === activeBucket ? " is-active" : "") + '" data-bucket="' + b.id + '">' +
      esc(b.label) + '<span class="cat__count">' + n + '</span></button>';
  }).join("");
  nav.querySelectorAll("[data-bucket]").forEach(function(btn){
    btn.addEventListener("click", function(){
      activeBucket = btn.getAttribute("data-bucket");
      renderCats();
      renderList();
      document.getElementById("sourceList").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
  var active = nav.querySelector(".cat.is-active");
  if (active) active.scrollIntoView({ inline: "center", block: "nearest" });
}
function renderList(){
  var list = document.getElementById("sourceList");
  var items = SOURCES.filter(function(s){ return s.bucket === activeBucket; })
    .slice().sort(function(a, b){ return String(a.date).localeCompare(String(b.date)); });
  if (!items.length){
    list.innerHTML = '<p class="source-list__empty">이 구간에 모은 소스가 아직 없어요.<br>소스를 찾으면 여기에 채워져요.</p>';
    return;
  }
  list.innerHTML = items.map(function(s){
    var on = isUsed(s);
    return '' +
    '<article class="source' + (on ? " is-used" : "") + '">' +
      '<div class="source__head">' +
        '<span class="source__date">' + esc(fmtDate(s.date)) + '</span>' +
        '<span class="' + badgeClass(s.source) + '">' + esc(s.source) + '</span>' +
        '<span class="source__used">사용</span>' +
      '</div>' +
      '<h2 class="source__title">' + esc(s.title) + '</h2>' +
      '<p class="source__content">' + esc(s.content) + '</p>' +
      '<div class="source__foot">' +
        (s.url ? '<a class="source__link" href="' + esc(s.url) + '" target="_blank" rel="noopener">원문 보기 ↗</a>' : '<span class="source__link source__link--none">창작 소스 · 원문 없음</span>') +
        '<label class="use-check"><input type="checkbox" data-used-key="' + esc(sourceKey(s)) + '"' + (on ? " checked" : "") + '> 사용 여부</label>' +
      '</div>' +
    '</article>';
  }).join("");
  list.querySelectorAll("[data-used-key]").forEach(function(box){
    box.addEventListener("change", function(){
      var key = box.getAttribute("data-used-key");
      var card = box.closest(".source");
      var on = box.checked;
      if (on){ used[key] = true; } else { delete used[key]; }
      saveUsed();
      card.classList.toggle("is-used", on);
      updateUsedStat();
      toast(on ? "사용으로 표시했어요" : "사용 표시를 취소했어요");
    });
  });
}
function updateUsedStat(){
  document.getElementById("statTotal").textContent = SOURCES.length;
  document.getElementById("statUsed").textContent = Object.keys(used).length;
}

/* ---------- 토스트 ---------- */
var toastTimer = null;
function toast(msg){
  var t = document.getElementById("toast");
  t.textContent = msg; t.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ t.classList.remove("is-show"); }, 2200);
}

/* ---------- 상단바 높이 → 카테고리 붙는 자리 / 플로팅 버튼 ---------- */
function syncTopbarHeight(){
  var bar = document.querySelector(".topbar");
  if (!bar) return;
  document.documentElement.style.setProperty("--topbar-h", bar.offsetHeight + "px");
}
syncTopbarHeight();
window.addEventListener("resize", syncTopbarHeight);
window.addEventListener("load", syncTopbarHeight);
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(syncTopbarHeight).catch(function(){});
}
(function(){
  var fabTop = document.getElementById("fabTop");
  if (!fabTop) return;
  function onScroll(){
    fabTop.classList.toggle("is-on", (window.scrollY || document.documentElement.scrollTop || 0) > 240);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  fabTop.addEventListener("click", function(e){
    e.preventDefault();
    try { window.scrollTo({ top: 0, behavior: "smooth" }); }
    catch(err){ window.scrollTo(0, 0); }
    if (history.replaceState) history.replaceState(null, "", location.pathname + location.search);
  });
})();

/* ---------- 시작 ---------- */
document.getElementById("topDday").textContent = ddayLabel();
renderCats();
renderList();
updateUsedStat();
})();

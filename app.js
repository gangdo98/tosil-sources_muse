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
  /* 예시:
  { bucket: "D-120~129", date: "2026-12-04", title: "아빠 목소리에 반응하는 태동",
    content: "아빠가 배에 대고 말 걸면 아기가 발로 통통 차서 대답해요.",
    url: "https://example.com/post", source: "블로그" },
  */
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
        '<a class="source__link" href="' + esc(s.url) + '" target="_blank" rel="noopener">원문 보기 ↗</a>' +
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

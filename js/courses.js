$(function () {
  // header 미디어쿼리
  // headerfooter start
  // 메뉴 열기
  $(".menu_bar").on("click", function () {
    $(".menu_open").addClass("on");
    $(".menu_bar").hide();
    $(".menu_openbar").show();
  });

  // 메뉴 닫기
  $(".menu_openbar").on("click", function () {
    $(".menu_open").removeClass("on");
    $(".menu_openbar").hide();
    $(".menu_bar").show();
  });
  //  headerfooter end
  //   설명
  //   제목 나타나기
  $(window).on("scroll", function () {
    let sc = $(window).scrollTop();

    let pos = $("#con01 .title").offset().top;

    if (sc >= pos - 500) {
      $("#con01 .title").addClass("active");
    } else {
      $("#con01 .title").removeClass("active");
    }
  });
  // 원
  $(window).on("scroll", function () {
    let sc = $(window).scrollTop();

    let pos = $("#con01 .circle").offset().top;

    if (sc >= pos - 500) {
      $("#con01 .circle").addClass("active");
    } else {
      $("#con01 .circle").removeClass("active");
    }
  });
  // 모바일에서만 메뉴 swiper
  const mobile = window.matchMedia("(max-width: 768px)");
  let menuSwiper = null;

  function toggleSwiper() {
    if (mobile.matches && !menuSwiper) {
      const now = $("#visual li a")
        .toArray()
        .findIndex((a) => a.pathname === location.pathname);

      menuSwiper = new Swiper(".menuSwiper", {
        slidesPerView: 4,
        slidesPerGroup: 4,
        spaceBetween: 6,
        initialSlide: Math.floor(Math.max(now, 0) / 4) * 4,
        navigation: { prevEl: ".menu-prev", nextEl: ".menu-next" },
      });
    } else if (!mobile.matches && menuSwiper) {
      menuSwiper.destroy(true, true);
      menuSwiper = null;
    }
  }
  mobile.addEventListener("change", toggleSwiper);
  toggleSwiper();
  // 설명
  function showTxt() {
    document.querySelectorAll(".txt").forEach(function (txt) {
      // clip-path가 걸린 자식 대신 .txt 자체의 위치를 확인
      const top = txt.getBoundingClientRect().top;
      txt.classList.toggle("active", top < window.innerHeight * 0.7);
    });
  }
  window.addEventListener("scroll", showTxt, { passive: true });
  showTxt();
});

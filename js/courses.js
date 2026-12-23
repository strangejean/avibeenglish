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
  ㅜ;
});

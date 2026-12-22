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
  // con02 setInterval
  let i = 0;
  setInterval(function () {
    if (i == 3) {
      i = 0;
    } else {
      i++;
    }
    $("#con02 p:first-child").fadeToggle(800);
    $("#con02 p:last-child").fadeToggle(800);
  }, 3000);
  //   line
  $(window).on("scroll", function () {
    let sc = $(window).scrollTop();

    let pos = $("#con03 .line01").offset().top;

    if (sc >= pos - 400) {
      $("#con03 .line01").addClass("active");
    } else {
      $("#con03 .line01").removeClass("active");
    }
  });

  // con01 스크롤

  $(window).on("scroll", function () {
    let sc = $(window).scrollTop();
    let pos = $("#con01 .con01_title").offset().top;
    // console.log(pos);
    if (sc >= pos - 3000) {
      $("#con01 .con01_title").addClass("active");
    } else {
      $("#con01 .con01_title").removeClass("active");
    }
  });
  // con01 스크롤2

  $(window).on("scroll", function () {
    let sc = $(window).scrollTop();
    let pos = $("#con01 .con01_txt01").offset().top;
    // console.log(pos);
    if (sc >= pos - 3000) {
      $("#con01 .con01_txt01").addClass("active");
    } else {
      $("#con01 .con01_txt01").removeClass("active");
    }
  });
  // con01 스크롤3

  $(window).on("scroll", function () {
    let sc = $(window).scrollTop();
    let pos = $("#con01 .con01_txt02").offset().top;
    // console.log(pos);
    if (sc >= pos - 3000) {
      $("#con01 .con01_txt02").addClass("active");
    } else {
      $("#con01 .con01_txt02").removeClass("active");
    }
  });
  // con01 스크롤4

  $(window).on("scroll", function () {
    let sc = $(window).scrollTop();
    let pos = $("#con01 .con01_txt03").offset().top;
    // console.log(pos);
    if (sc >= pos - 3000) {
      $("#con01 .con01_txt03").addClass("active");
    } else {
      $("#con01 .con01_txt03").removeClass("active");
    }
  });
  // con03 스크롤

  $(window).on("scroll", function () {
    let sc = $(window).scrollTop();
    let pos = $("#con03 h2").offset().top;
    // console.log(pos);
    if (sc >= pos - 3000) {
      $("#con03 h2").addClass("active");
    } else {
      $("#con03 h2").removeClass("active");
    }
  });
  // con03 스크롤

  $(window).on("scroll", function () {
    let sc = $(window).scrollTop();
    let pos = $("#con03 .profile").offset().top;
    // console.log(pos);
    if (sc >= pos - 3000) {
      $("#con03 .profile").addClass("active");
    } else {
      $("#con03 .profile").removeClass("active");
    }
  });
});

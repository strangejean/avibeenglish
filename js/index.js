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
  // 비주얼 setInterval
  let i = 0;
  setInterval(function () {
    if (i == 3) {
      i = 0;
    } else {
      i++;
    }
    $(".visual_txt_kr").fadeToggle(800);
    $(".visual_txt_eng").fadeToggle(800);
  }, 3500);
  // con01 별 스크롤
  $(window).on("scroll", function () {
    let sc = $(window).scrollTop();
    let pos = $("#con01").offset().top; // .star 말고 #con01 (섹션) 위치로 변경

    if (sc >= pos - 500) {
      $("#con01 .star").addClass("active");
    } else {
      $("#con01 .star").removeClass("active");
    }
  });
  // con01 글씨 스크롤
  $(window).on("scroll", function () {
    let sc = $(window).scrollTop();
    let pos = $("#con01 .con01_wrap img ").offset().top;
    // console.log(pos);
    if (sc >= pos - 400) {
      $("#con01 .con01_wrap").addClass("up");
    } else {
      $("#con01 .con01_wrap").removeClass("up");
    }
  });
  // con02
  // con02 휠/터치 메뉴
  let current = -1;
  let locked = false;

  // 한 칸 이동. 끝이라 처리 못 하면 false (→ 페이지가 그대로 스크롤됨)
  function move(down) {
    if (down && current == 8) return false;
    if (!down && current == -1) return false;
    if (locked) return true;

    if (down) {
      current = current + 1;
    } else {
      current = current - 1;
    }

    $("#con02 .class_list li").removeClass("on passed");

    if (current >= 0) {
      $("#con02 .class_list li").eq(current).addClass("on");
      $("#con02 .class_list li").slice(0, current).addClass("passed");
    }

    // 한 줄 높이를 직접 재기 (제목 + padding = 80px)
    if (current > 2) {
      let row = $("#con02 .class_list li").eq(0).outerHeight();
      $("#con02 .class_list").css(
        "transform",
        "translateY(" + -(current - 2) * row + "px)",
      );
    } else {
      $("#con02 .class_list").css("transform", "translateY(0)");
    }

    locked = true;
    setTimeout(function () {
      locked = false;
    }, 700);
    return true;
  }

  // PC: 휠
  $("#con02").on("wheel", function (e) {
    let down = e.originalEvent.deltaY > 0;
    if (move(down)) {
      e.preventDefault();
    }
  });

  // 모바일: 스와이프
  let startY = 0;
  let sec = document.getElementById("con02");

  sec.addEventListener("touchstart", function (e) {
    startY = e.touches[0].clientY;
  });

  sec.addEventListener(
    "touchmove",
    function (e) {
      let y = e.touches[0].clientY;
      let diff = startY - y;
      let down = diff > 0;

      if (down && current == 8) return;
      if (!down && current == -1) return;

      e.preventDefault();

      if (locked) {
        // 애니메이션 중이면 기준점만 갱신
        startY = y;
        return;
      }

      if (Math.abs(diff) > 30) {
        move(down);
        startY = y;
      }
    },
    { passive: false },
  );
  // con03 요소
  // con03 요소 다가오는 효과
  $(window).on("scroll", function () {
    let sc = $(window).scrollTop();
    let pos = $("#con03 .elements img").offset().top;

    if (sc >= pos - 400) {
      $("#con03 .elements img").addClass("active");
    } else {
      $("#con03 .elements img").removeClass("active");
    }
    2;
  });
  // con03  텍스트
  $(window).on("scroll", function () {
    let sc = $(window).scrollTop();
    let pos = $("#con03 .con03_txt").offset().top;
    // console.log(pos);
    if (sc >= pos - 1000) {
      $("#con03 .con03_txt ").addClass("active");
    } else {
      $("#con03 .con03_txt").removeClass("active");
    }
  });
  // con04 시계

  $(function () {
    var days = ["일", "월", "화", "수", "목", "금", "토"];

    function pad(n) {
      return n < 10 ? "0" + n : "" + n;
    }

    function updateClock() {
      // 접속 위치와 상관없이 한국 시간(KST) 기준
      var now = new Date(
        new Date().toLocaleString("en-US", { timeZone: "Asia/Seoul" }),
      );

      var dateText =
        now.getMonth() +
        1 +
        "월 " +
        now.getDate() +
        "일 " +
        days[now.getDay()] +
        "요일";
      var timeText = pad(now.getHours()) + ":" + pad(now.getMinutes());

      $(".avibe-clock__date").text(dateText);
      $(".avibe-clock__time").text(timeText);
      $(".avibe-clock").addClass("is-ready");
    }

    updateClock();
    setInterval(updateClock, 1000);
  });

  // con04 알림 스크롤
  $(window).on("scroll", function () {
    let sc = $(window).scrollTop();
    let pos = $("#con04 .alarm01 ").offset().top;
    // console.log(pos);
    if (sc >= pos - 800) {
      $("#con04 .alarm01").addClass("up");
    } else {
      $("#con04 .alarm01").removeClass("up");
    }
  });
  // con04 알림2 스크롤
  $(window).on("scroll", function () {
    let sc = $(window).scrollTop();
    let pos = $("#con04 .alarm02 ").offset().top;
    // console.log(pos);
    if (sc >= pos - 700) {
      $("#con04 .alarm02").addClass("up");
    } else {
      $("#con04 .alarm02").removeClass("up");
    }
  });
  // con04 인스타 사진: 터치 기기에서 탭하면 넘기기
  $("#con04 .feed02 li").on("click", function () {
    if (window.matchMedia("(hover: none)").matches) {
      // 터치 기기일 때만
      $(this).toggleClass("show");
    }
  });
  // con05  맵 스크롤

  $(window).on("scroll", function () {
    let sc = $(window).scrollTop();
    let pos = $("#con05 .map_img  ").offset().top;
    // console.log(pos);
    if (sc >= pos - 400) {
      $("#con05 .map_img").addClass("up");
    } else {
      $("#con05 .map_img").removeClass("up");
    }
  });
  // con05  글씨

  $(window).on("scroll", function () {
    let sc = $(window).scrollTop();
    let pos = $("#con05 .map_detail  ").offset().top;
    // console.log(pos);
    if (sc >= pos - 400) {
      $("#con05 .map_detail").addClass("up");
    } else {
      $("#con05 .map_detail").removeClass("up");
    }
  });
  function fitSections() {
    const w = document.documentElement.clientWidth;
    let base = 0; // 모바일은 그대로
    if (window.matchMedia("(min-width: 1200px)").matches) base = 1920;
    else if (window.matchMedia("(min-width: 769px)").matches) base = 1199;

    document.querySelectorAll(".con03_inner, .con04_inner").forEach((el) => {
      el.style.zoom = base ? Math.min(1, w / base) : "";
    });
  }
  window.addEventListener("resize", fitSections);
  fitSections();
});

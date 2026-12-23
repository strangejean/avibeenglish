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
  $(function () {
    const $items = $(".ring-item");
    const total = $items.length; // 4
    let cur = 0;
    let busy = false;

    function render() {
      $items.each(function (i) {
        const p = (i - cur + total) % total; // 0:가운데 1:오른쪽 2:뒤 3:왼쪽
        $(this)
          .removeClass("p0 p1 p2 p3")
          .addClass("p" + p);
      });
    }

    function go(dir) {
      // dir: +1 다음, -1 이전
      if (busy) return;
      busy = true;
      cur = (cur + dir + total) % total;
      render();
      setTimeout(() => (busy = false), 700);
    }

    render();

    // 마우스 / 터치 드래그
    let startX = 0,
      dragging = false;

    $(".ring").on("pointerdown", function (e) {
      dragging = true;
      startX = e.clientX;
    });

    $(window).on("pointerup", function (e) {
      if (!dragging) return;
      dragging = false;
      const diff = e.clientX - startX;
      if (diff < -50)
        go(1); // 왼쪽으로 끌면 다음
      else if (diff > 50) go(-1); // 오른쪽으로 끌면 이전
    });

    // 옆 사진 클릭해도 앞으로 나오게
    $items.on("click", function () {
      if ($(this).hasClass("p1")) go(1);
      if ($(this).hasClass("p3")) go(-1);
    });

    // 자동 회전을 원하면 주석 해제
    // setInterval(() => go(1), 3500);
  });
  //  강사소개
  //   원장 페이지
  $("#con02 .card01 li:nth-of-type(1) .more").on("click", function () {
    $("#con02 .card02 li:nth-of-type(1)").addClass("on");
  });
  $("#con02 .card02 li:nth-of-type(1) i").on("click", function () {
    $("#con02 .card02 li:nth-of-type(1)").removeClass("on");
  });
  //   강사01
  $("#con02 .card01 li:nth-of-type(2) .more").on("click", function () {
    $("#con02 .card02 li:nth-of-type(2)").addClass("on");
  });
  $("#con02 .card02 li:nth-of-type(2) i").on("click", function () {
    $("#con02 .card02 li:nth-of-type(2)").removeClass("on");
  });
  //   강사02
  $("#con02 .card01 li:nth-of-type(3) .more").on("click", function () {
    $("#con02 .card02 li:nth-of-type(3)").addClass("on");
  });
  $("#con02 .card02 li:nth-of-type(3) i").on("click", function () {
    $("#con02 .card02 li:nth-of-type(3)").removeClass("on");
  });
  //   강사03
  $("#con02 .card01 li:nth-of-type(4) .more").on("click", function () {
    $("#con02 .card02 li:nth-of-type(4)").addClass("on");
  });
  $("#con02 .card02 li:nth-of-type(4) i").on("click", function () {
    $("#con02 .card02 li:nth-of-type(4)").removeClass("on");
  });
  // faq
  $("#con03 .FAQ .Q i").on("click", function () {
    const li = $(this).closest("li");

    li.find(".A").stop().slideDown();
    li.find(".Q i").hide();
    li.find(".A i").show();
  });

  $("#con03 .FAQ .A i").on("click", function () {
    const li = $(this).closest("li");

    li.find(".A").stop().slideUp();
    li.find(".A i").hide();
    li.find(".Q i").show();
  });
  // 화면 고정
  function fitPage() {
    const w = document.documentElement.clientWidth;
    let base = 0; // 모바일은 그대로
    if (window.matchMedia("(min-width: 1200px)").matches) base = 1920;
    else if (window.matchMedia("(min-width: 769px)").matches) base = 1199;

    const shrink = base && w < base;
    document
      .querySelectorAll("header, #visual, #con01, #con02, #con03")
      .forEach((el) => {
        el.style.width = shrink ? base + "px" : "";
        el.style.zoom = shrink ? w / base : "";
      });
  }
  window.addEventListener("resize", fitPage);
  fitPage();
});

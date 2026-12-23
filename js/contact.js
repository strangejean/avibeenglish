$(function () {
  $(window).on("scroll", function () {
    let sc = $(window).scrollTop();

    let pos = $("#visual .box").offset().top;

    if (sc >= pos - 500) {
      $("#visual .box").addClass("active");
    } else {
      $("#visual .box").removeClass("active");
    }
  });
});

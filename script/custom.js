$(function () {
  $("nav .mainmenu").mouseover(function () {
    $("nav").addClass("on");
    $(".sub").stop().slideDown();
  });
  $(".sub").mouseover(function () {
    $(".sub").stop().slideDown();
  });
  $("header").mouseout(function () {
    $("nav").removeClass("on");
    $(".sub").stop().slideUp();
  });

  let total = $(".visual li").length;
  let i = 0;
  setInterval(function () {
    if (i == total - 1) {
      i = 0;
    } else {
      i++;
    }
    $(".visual li").fadeOut();
    $(".visual li").eq(i).fadeIn();
  }, 5000);
});

$(function () {
  $("#fadeOut").on("click", function () { $("#gallery").fadeOut(500); });
  $("#fadeIn").on("click", function () { $("#gallery").fadeIn(500); });
  $("#slideToggle").on("click", function () { $("#gallery").slideToggle(500); });
});
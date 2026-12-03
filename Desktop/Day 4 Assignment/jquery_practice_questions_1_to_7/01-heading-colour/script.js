$(function () {
  const colours = ["#6d5dfc", "#e0527b", "#159b78", "#e28a2b", "#2878c7"];
  let index = 0;

  $("#changeColor").on("click", function () {
    $("#heading").css("color", colours[index]);
    $("#message").text("Heading colour changed!");
    index = (index + 1) % colours.length;
  });

  $("#resetColor").on("click", function () {
    $("#heading").css("color", "");
    $("#message").text("Original colour restored.");
    index = 0;
  });
});
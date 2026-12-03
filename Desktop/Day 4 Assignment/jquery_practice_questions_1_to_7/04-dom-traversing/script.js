$(function () {
  $(".student").on("click", function () {
    $("#studentList").removeClass("parent-highlight");
    $("#studentList li").removeClass("sibling-highlight selected-highlight");
    const item = $(this).closest("li");
    item.addClass("selected-highlight");
    item.siblings().addClass("sibling-highlight");
    item.parent().addClass("parent-highlight");
    $("#traverseMessage").text("Selected: " + $(this).text() +
      ". Used closest(), siblings() and parent().");
  });
});
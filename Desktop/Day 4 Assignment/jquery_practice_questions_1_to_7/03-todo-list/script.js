$(function () {
  $("#todoForm").on("submit", function (event) {
    event.preventDefault();
    const task = $("#taskInput").val().trim();
    if (!task) {
      $("#todoMessage").text("Please enter a task first.");
      return;
    }
    const item = $("<li>");
    $("<span>").text(task).appendTo(item);
    $("<button>").addClass("delete small").attr("type", "button").text("Delete").appendTo(item);
    $("#todoList").append(item);
    $("#taskInput").val("").trigger("focus");
    $("#todoMessage").text("Task added successfully.");
  });

  // Delegated event handler also works for Delete buttons added later.
  $("#todoList").on("click", ".delete", function () {
    $(this).closest("li").remove();
    $("#todoMessage").text("Task removed.");
  });
});
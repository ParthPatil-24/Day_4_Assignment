$(function () {
  $("#loadEmployee").on("click", function () {
    const id = Number($("#employeeId").val());
    if (!Number.isInteger(id) || id < 1 || id > 10) {
      $("#employeeResult").html('<p class="error">Enter an employee ID from 1 to 10.</p>');
      return;
    }
    $("#employeeResult").html('<p class="muted">Loading employee details...</p>');
    $.ajax({
      url: "https://jsonplaceholder.typicode.com/users/" + id,
      method: "GET",
      dataType: "json"
    }).done(function (employee) {
      const panel = $("<div>");
      $("<h2>").text(employee.name).appendTo(panel);
      $("<p>").text("Username: " + employee.username).appendTo(panel);
      $("<p>").text("Email: " + employee.email).appendTo(panel);
      $("<p>").text("Phone: " + employee.phone).appendTo(panel);
      $("<p>").text("Company: " + employee.company.name).appendTo(panel);
      $("#employeeResult").empty().append(panel);
    }).fail(function () {
      $("#employeeResult").html('<p class="error">Unable to load details. Check your internet connection and try again.</p>');
    });
  });
});
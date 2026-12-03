$(function () {
  $("#registrationForm").on("submit", function (event) {
    event.preventDefault();
    const name = $("#fullName").val().trim();
    const email = $("#email").val().trim();
    const phone = $("#phone").val().trim();
    const password = $("#password").val();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[0-9]{10}$/;
    let errors = [];

    if (name.length < 2) errors.push("Enter a valid full name.");
    if (!emailPattern.test(email)) errors.push("Enter a valid email address.");
    if (!phonePattern.test(phone)) errors.push("Phone number must contain exactly 10 digits.");
    if (password.length < 8) errors.push("Password must be at least 8 characters.");

    if (errors.length) {
      $("#formMessage").removeClass("success").addClass("error")
        .html("<strong>Please fix the following:</strong><ul></ul>");
      errors.forEach(function (error) {
        $("<li>").text(error).appendTo("#formMessage ul");
      });
    } else {
      $("#formMessage").removeClass("error").addClass("success")
        .text("Registration details validated successfully for " + name + ".");
      this.reset();
    }
  });
});
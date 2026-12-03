$(function () {
    let studentsAdded = 0;

    // Update the date shown in the dashboard header.
    const today = new Date();
    $("#todayDate").text(today.toLocaleDateString("en-IN", {
        day: "2-digit", month: "short", year: "numeric"
    }));

    function updateStats() {
        const count = $("#studentList .student-item").length;
        $("#totalCount").text(count);
        $("#recentCount").text(studentsAdded);
        $("#recordPill").text(count);
        $("#showingCount").text("Showing " + $("#studentList .student-item:visible").length + " of " + count + " records");
        if ($("#listContainer").is(":visible")) {
            $("#listStatus").text("Visible");
        } else {
            $("#listStatus").text("Hidden");
        }
    }

    function showMessage(message, type) {
        $("#message").removeClass("success error").addClass(type).text(message);
    }

    function initials(name) {
        return name.trim().split(/\s+/).slice(0, 2).map(part => part.charAt(0)).join("");
    }

    // Validate form and create a student record dynamically.
    $("#studentForm").on("submit", function (event) {
        event.preventDefault();

        const name = $("#name").val().trim();
        const email = $("#email").val().trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (name === "" || !emailPattern.test(email)) {
            showMessage("Please enter a student name and a valid email address.", "error");
            return;
        }

        // Build elements with text() so entered values are treated as text.
        const item = $("<li>").addClass("student-item");
        $("<div>").addClass("student-avatar").text(initials(name)).appendTo(item);

        const details = $("<div>").addClass("student-details");
        $("<strong>").text(name).appendTo(details);
        $("<small>").text(email).appendTo(details);

        $("<span>").addClass("student-status").text("Active").appendTo(item);
        $("<button>")
            .attr("type", "button")
            .addClass("delete")
            .text("Delete")
            .appendTo(item);

        item.prepend(details);
        // Move avatar before the details section.
        item.find(".student-avatar").detach().prependTo(item);
        $("#studentList").find("#emptyState").remove();
        $("#studentList").prepend(item);

        studentsAdded++;
        $("#studentForm")[0].reset();
        showMessage("Student added successfully!", "success");
        updateStats();
    });

    // Event delegation works for Delete buttons created dynamically.
    $("#studentList").on("click", ".delete", function () {
        const item = $(this).closest(".student-item");
        item.fadeOut(350, function () {
            $(this).remove();
            if ($("#studentList .student-item").length === 0) {
                $("#studentList").html(
                    '<li class="empty-state" id="emptyState"><span class="empty-icon">♙</span><strong>No students yet</strong><small>Add your first student using the form.</small></li>'
                );
            }
            updateStats();
        });
        showMessage("Student record deleted.", "success");
    });

    // Show/hide the student list with a jQuery effect.
    $("#toggle").on("click", function () {
        $("#listContainer").slideToggle(300, function () {
            const isVisible = $("#listContainer").is(":visible");
            $("#toggle").html(isVisible ? "<span>⌄</span> Hide list" : "<span>⌃</span> Show list");
            $("#toggleIcon").text(isVisible ? "⌄" : "⌃");
            updateStats();
        });
    });

    // Search through dynamically added student records.
    $("#searchStudent").on("input", function () {
        const query = $(this).val().toLowerCase().trim();
        $("#studentList .student-item").each(function () {
            const recordText = $(this).text().toLowerCase();
            $(this).toggle(recordText.includes(query));
        });
        updateStats();
    });

    updateStats();
});

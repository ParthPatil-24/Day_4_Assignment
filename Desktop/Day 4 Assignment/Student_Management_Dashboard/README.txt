STUDENT MANAGEMENT DASHBOARD - INTEGRATED MINI PROJECT
=======================================================

This project follows the Day 4 jQuery PDF, section 7: Integrated Mini Project.

REQUIREMENTS IMPLEMENTED
------------------------
1. Enter a student name and email address.
2. Validate the form before adding a record.
3. Add student records dynamically to a list.
4. Delete individual student records.
5. Hide and show the student list.
6. Display success or error feedback.

FILES
-----
index.html  - Dashboard layout and form
style.css   - Responsive dashboard design and animations
script.js   - jQuery validation, dynamic elements, delete, search and effects

HOW TO RUN IN VS CODE
---------------------
1. Extract Student_Management_Dashboard_Task.zip.
2. Open the Student_Management_Dashboard folder in VS Code.
3. Install the Live Server extension if needed.
4. Right-click index.html and select "Open with Live Server".
5. The project opens in your browser.

IMPORTANT
---------
This is a frontend jQuery mini project. Maven, Java, Tomcat and a database are not required.
jQuery is loaded from its CDN, so an internet connection is needed.

JQUERY CONCEPTS USED
-------------------
- $(function() {})  : document ready
- .on("submit")     : form submit event
- .val()            : read form values
- .trim()           : remove extra spaces
- Regular expression: validate email format
- $("<li>")         : create HTML elements dynamically
- .text()           : insert text safely
- .append()         : add elements
- .prepend()        : add newest record at the top
- .on("click", ...) : event delegation for dynamic Delete buttons
- .closest("li")    : find the selected record
- .fadeOut()        : animate deletion
- .remove()         : remove the record
- .slideToggle()    : hide/show records
- .toggle()         : filter records during search
- .css() / classes  : feedback styling

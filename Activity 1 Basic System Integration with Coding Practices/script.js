// ===== Element references =====
const studentForm = document.getElementById("studentForm");
const outputSection = document.getElementById("output");
const studentOutput = document.getElementById("studentOutput");
const enrollmentOutput = document.getElementById("enrollmentOutput");

// Every form field in one list: its id and the label used in error messages.
// Validation and data collection both loop over this list (no repeated code).
const formFields = [
    { id: "studentId", label: "Student ID" },
    { id: "fullName", label: "Full Name" },
    { id: "course", label: "Course" },
    { id: "yearLevel", label: "Year Level" },
    { id: "subjectName", label: "Subject Name" },
    { id: "enrollmentStatus", label: "Enrollment Status" }
];

// ===== Validation =====

// Checks one field; shows or clears its error message. Returns true if valid.
function validateField(field) {
    const input = document.getElementById(field.id);
    const errorMessage = document.getElementById(field.id + "Error");
    const isValid = input.value.trim() !== "";

    errorMessage.textContent = isValid ? "" : field.label + " is required.";
    input.classList.toggle("invalid", !isValid);
    return isValid;
}

// Validates every field. All fields are checked so all errors show at once.
function validateForm() {
    let allValid = true;
    formFields.forEach(function (field) {
        if (!validateField(field)) {
            allValid = false;
        }
    });
    return allValid;
}

// ===== Data handling =====

// Reads the form values and groups them into student and enrollment data.
function collectFormData() {
    const getValue = function (id) {
        return document.getElementById(id).value.trim();
    };

    return {
        student: {
            "Student ID": getValue("studentId"),
            "Full Name": getValue("fullName"),
            "Course": getValue("course"),
            "Year Level": getValue("yearLevel")
        },
        enrollment: {
            "Subject Name": getValue("subjectName"),
            "Enrollment Status": getValue("enrollmentStatus")
        }
    };
}

// ===== Display =====

// Builds one label/value row. Status values get a colored badge.
function createOutputRow(label, value) {
    const row = document.createElement("div");
    row.className = "output-row";

    const term = document.createElement("dt");
    term.textContent = label;

    const description = document.createElement("dd");
    if (label === "Enrollment Status") {
        const badge = document.createElement("span");
        badge.className = "badge badge-" + value.toLowerCase();
        badge.textContent = value;
        description.appendChild(badge);
    } else {
        // textContent (not innerHTML) keeps user input from being run as HTML
        description.textContent = value;
    }

    row.appendChild(term);
    row.appendChild(description);
    return row;
}

// Fills a <dl> container with rows from a data object.
function renderSection(container, data) {
    container.innerHTML = "";
    Object.entries(data).forEach(function ([label, value]) {
        container.appendChild(createOutputRow(label, value));
    });
}

// Shows student and enrollment information together in one interface.
function displayRecord(record) {
    renderSection(studentOutput, record.student);
    renderSection(enrollmentOutput, record.enrollment);
    outputSection.classList.remove("hidden");
}

// ===== Event listeners =====

// On submit: validate first, then collect and display the data.
studentForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (validateForm()) {
        displayRecord(collectFormData());
    }
});

// Clear button: remove error messages and hide the output.
studentForm.addEventListener("reset", function () {
    formFields.forEach(function (field) {
        document.getElementById(field.id + "Error").textContent = "";
        document.getElementById(field.id).classList.remove("invalid");
    });
    outputSection.classList.add("hidden");
});

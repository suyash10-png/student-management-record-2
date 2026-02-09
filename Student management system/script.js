let students = [];

const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const id = document.getElementById("studentId").value;
    const name = document.getElementById("name").value;
    const roll = document.getElementById("roll").value;
    const studentClass = document.getElementById("class").value;

    if (id === "") {
        // Add student
        students.push({ name, roll, studentClass });
    } else {
        // Edit student
        students[id] = { name, roll, studentClass };
        document.getElementById("studentId").value = "";
    }

    form.reset();
    displayStudents();
});

function displayStudents() {
    table.innerHTML = "";

    students.forEach((student, index) => {
        table.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${student.name}</td>
                <td>${student.roll}</td>
                <td>${student.studentClass}</td>
                <td>
                    <button class="btn btn-warning btn-sm" onclick="editStudent(${index})">Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteStudent(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}

function editStudent(index) {
    document.getElementById("studentId").value = index;
    document.getElementById("name").value = students[index].name;
    document.getElementById("roll").value = students[index].roll;
    document.getElementById("class").value = students[index].studentClass;
}

function deleteStudent(index) {
    if (confirm("Are you sure you want to delete this student?")) {
        students.splice(index, 1);
        displayStudents();
    }
}

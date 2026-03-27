let students = JSON.parse(localStorage.getItem("students")) || [];

function render(data = students) {
    const table = document.getElementById("listStudent");

    table.innerHTML = data.map((student, index) => {
        let result = student.score >= 50 ? "Passed" : "Failed";

        return `
            <tr>
                <td>${index + 1}</td>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.email}</td>
                <td>${student.score}</td>
                <td>${result}</td>
            </tr>
        `;
    }).join("");
}

function addStudent() {
    const inputId = document.getElementById("studentId");
    const inputName = document.getElementById("studentName");
    const inputEmail = document.getElementById("studentEmail");
    const inputScore = document.getElementById("studentScore");

    let id = inputId.value.trim();
    let name = inputName.value.trim();
    let email = inputEmail.value.trim();
    let score = +inputScore.value;

    if (id === "") {
        alert("Mã sinh viên không được để trống");
        return;
    }
    if (name === "") {
        alert("Tên sinh viên không được để trống");
        return;
    }
    if (email === "") {
        alert("Email không được để trống");
        return;
    }
    if (isNaN(score)) {
        alert("Điểm không hợp lệ");
        return;
    }

    const newStudent = {
        id,
        name,
        email,
        score
    };

    students.push(newStudent);

    saveData();
    render();
    resetForm();
}

function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
}

function resetForm() {
    document.getElementById("studentId").value = "";
    document.getElementById("studentName").value = "";
    document.getElementById("studentEmail").value = "";
    document.getElementById("studentScore").value = "";
}

render();
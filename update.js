const API_URL = "http://gadimovsabir-001-site9.mtempurl.com/api/Students";

function readForm() {
    const name = document.getElementById("name")?.value.trim();
    const surname = document.getElementById("surname")?.value.trim();
    const fatherName = document.getElementById("fatherName")?.value.trim();
    const profilePhoto = document.getElementById("profilePhoto")?.value.trim();
    const age = parseInt(document.getElementById("age")?.value.trim());
    const grade = parseInt(document.getElementById("grade")?.value.trim());
    const bio = document.getElementById("bio")?.value.trim();

    if (!name) { alert("Ad boş ola bilməz!"); return null; }
    if (!surname) { alert("Soyad boş ola bilməz!"); return null; }
    if (isNaN(age) || age < 0) { alert("Yaş mənfi və ya boş ola bilməz!"); return null; }
    if (isNaN(grade) || grade < 0) { alert("Qiymət mənfi və ya boş ola bilməz!"); return null; }

    return { name, surname, fatherName, profilePhoto, age, grade, bio };
}

function createStudent() {
    const student = readForm();
    if (!student) return;

    fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(student)
    })
    .then(res => {
        if (!res.ok) throw new Error("Create failed: " + res.status);
        alert("Tələbə uğurla əlavə edildi!");
        window.location.href = "index.html";
    })
    .catch(err => alert("Xəta: " + err.message));
}

function updateStudent() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    if (!id) { alert("ID tapılmadı."); return; }

    const student = readForm();
    if (!student) return;

    fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(student)
    })
    .then(res => {
        if (!res.ok) throw new Error("Update failed: " + res.status);
        alert("Tələbə uğurla yeniləndi!");
        window.location.href = "index.html";
    })
    .catch(err => alert("Xəta: " + err.message));
}

function loadStudentForEdit() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    if (!id) return;

    fetch(`${API_URL}/${id}`)
    .then(res => {
        if (!res.ok) throw new Error("Student tapılmadı: " + res.status);
        return res.json();
    })
    .then(s => {
        document.getElementById("name").value = s.name ?? "";
        document.getElementById("surname").value = s.surname ?? "";
        document.getElementById("fatherName").value = s.fatherName ?? "";
        document.getElementById("profilePhoto").value = s.profilePhoto ?? "";
        document.getElementById("age").value = s.age ?? "";
        document.getElementById("grade").value = s.grade ?? "";
        document.getElementById("bio").value = s.bio ?? "";

        document.getElementById("saveBtn").textContent = "Update";
        document.getElementById("pageTitle").textContent = "Update Student";
    })
    .catch(err => alert("Xəta: " + err.message));
}

document.addEventListener("DOMContentLoaded", () => {
    loadStudentForEdit();

    const saveBtn = document.getElementById("saveBtn");
    if (saveBtn) {
        saveBtn.addEventListener("click", () => {
            const params = new URLSearchParams(window.location.search);
            const id = params.get("id");
            if (id) updateStudent();
            else createStudent();
        });
    }
});

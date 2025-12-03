const API_URL = "http://gadimovsabir-001-site9.mtempurl.com/api/Students";

function getStudents() {
    fetch(API_URL)
        .then(res => { if (!res.ok) throw new Error(res.status); return res.json(); })
        .then(data => fillTable(data))
        .catch(err => {
            console.error(err);
            const table = document.getElementById("studentTable");
            if(table) table.innerHTML = `<tr><td colspan="9">Xəta: ${err.message}</td></tr>`;
        });
}

function fillTable(data) {
    const table = document.getElementById("studentTable");
    if(!table) return;
    table.innerHTML = "";

    data.forEach((s,i) => {
        table.innerHTML += `
        <tr>
            <td>${i+1}</td>
            <td>${escapeHtml(s.name)}</td>
            <td>${escapeHtml(s.surname)}</td>
            <td>${escapeHtml(s.fatherName)}</td>
            <td><img src="${escapeHtml(s.profilePhoto)}" alt="Profile"></td>
            <td>${escapeHtml(s.age)}</td>
            <td>${escapeHtml(s.grade)}</td>
            <td>${escapeHtml(s.bio)}</td>
            <td>
                <button class="action-btn edit" onclick="editStudent(${s.id})">Edit</button>
                <button class="action-btn delete" onclick="deleteStudent(${s.id})">Delete</button>
            </td>
        </tr>`;
    });
}

function editStudent(id) {
    window.location.href = `update.html?id=${id}`;
}

function deleteStudent(id) {
    if(!confirm("Bu tələbəni silmək istədiyinizə əminsiniz?")) return;
    fetch(`${API_URL}/${id}`, { method: "DELETE" })
        .then(res => { if(!res.ok) throw new Error(res.status); getStudents(); })
        .catch(err => alert("Silinmə xətası: "+err.message));
}

function readForm() {
    const name = document.getElementById("name")?.value.trim();
    const surname = document.getElementById("surname")?.value.trim();
    const fatherName = document.getElementById("fatherName")?.value.trim() || "";
    const profilePhoto = document.getElementById("profilePhoto")?.value.trim() || "";
    const age = parseInt(document.getElementById("age")?.value.trim());
    const grade = parseInt(document.getElementById("grade")?.value.trim());
    const bio = document.getElementById("bio")?.value.trim() || "";

    if(!name) { alert("Ad boş ola bilməz!"); return null; }
    if(!surname) { alert("Soyad boş ola bilməz!"); return null; }
    if(isNaN(age) || age<0) { alert("Yaş mənfi və ya boş ola bilməz!"); return null; }
    if(isNaN(grade) || grade<0) { alert("Qiymət mənfi və ya boş ola bilməz!"); return null; }

    return { name, surname, fatherName, profilePhoto, age, grade, bio };
}

function createStudent() {
    const student = readForm();
    if(!student) return;

    fetch(API_URL, {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify(student)
    })
    .then(res=>{ if(!res.ok) throw new Error(res.status); alert("Uğurla əlavə edildi!"); window.location.href="index.html"; })
    .catch(err=>alert("Xəta: "+err.message));
}

function updateStudent() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    if(!id){ alert("ID tapılmadı"); return; }

    const student = readForm();
    if(!student) return;

    fetch(`${API_URL}/${id}`, {
        method:"PUT",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify(student)
    })
    .then(res=>{ if(!res.ok) throw new Error(res.status); alert("Uğurla yeniləndi!"); window.location.href="index.html"; })
    .catch(err=>alert("Xəta: "+err.message));
}

function loadStudentForEdit() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    if(!id) return;

    fetch(`${API_URL}/${id}`)
    .then(res=>{ if(!res.ok) throw new Error(res.status); return res.json(); })
    .then(s=>{
        document.getElementById("name").value = s.name ?? "";
        document.getElementById("surname").value = s.surname ?? "";
        document.getElementById("fatherName").value = s.fatherName ?? "";
        document.getElementById("profilePhoto").value = s.profilePhoto ?? "";
        document.getElementById("age").value = s.age ?? "";
        document.getElementById("grade").value = s.grade ?? "";
        document.getElementById("bio").value = s.bio ?? "";

        const btn = document.getElementById("saveBtn");
        if(btn) btn.textContent = "Update";
        const title = document.getElementById("pageTitle");
        if(title) title.textContent = "Update Student";
    })
    .catch(err=>alert("Xəta: "+err.message));
}

function escapeHtml(str){
    if(!str) return "";
    return String(str).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")
                      .replace(/"/g,"&quot;").replace(/'/g,"&#039;");
}

document.addEventListener("DOMContentLoaded",()=>{
    if(document.getElementById("studentTable")) getStudents();
    if(document.getElementById("saveBtn")){
        loadStudentForEdit();
        document.getElementById("saveBtn").addEventListener("click",()=>{
            const params = new URLSearchParams(window.location.search);
            const id = params.get("id");
            if(id) updateStudent();
            else createStudent();
        });
    }
});

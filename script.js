let students = JSON.parse(localStorage.getItem("students")) || [];

function addStudent() {
  let name = document.getElementById("name").value;
  let age = document.getElementById("age").value;

  let student = { name, age };
  students.push(student);

  localStorage.setItem("students", JSON.stringify(students));
  displayStudents();
}

function displayStudents() {
  let list = document.getElementById("list");
  list.innerHTML = "";

  students.forEach((s, index) => {
    let li = document.createElement("li");
    li.innerHTML = `${s.name} (${s.age}) 
    <button onclick="deleteStudent(${index})">Delete</button>`;
    list.appendChild(li);
  });
}

function deleteStudent(index) {
  students.splice(index, 1);
  localStorage.setItem("students", JSON.stringify(students));
  displayStudents();
}

displayStudents();
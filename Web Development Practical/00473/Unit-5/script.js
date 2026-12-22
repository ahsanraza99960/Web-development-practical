// Load skills from student.json
fetch("student.json")
  .then(res => res.json())
  .then(data => {
    document.getElementById("skill-list").innerHTML =
      data.skills.map(s => `<li>${s}</li>`).join("");
  })
  .catch(() => console.log("Open through a server or GitHub Pages to load JSON"));

fetch("http://localhost:4000/api/courses")
    .then((response) => response.json())   // لازم return
    .then((data) => {
        console.log(data); // هنا هيطبع البيانات اللي جاية من API
    })
    .catch((error) => console.error("Error fetching courses:", error));

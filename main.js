const myForm = document.getElementById("myForm");

var img = document.createElement("img");
img.id = "preview_img";
const uploaded_img = document.getElementById("img");
let uploaded_img_src = "";

uploaded_img.addEventListener("change", e => {
    uploaded_img_src = URL.createObjectURL(e.target.files[0]);
});

myForm.addEventListener("submit", (e) => {
    e.preventDefault();

    alert("Student Enrolled!");

    var t_row = document.getElementById("t_row");

    var e_row = document.createElement("tr");
    t_row.appendChild(e_row);

    // Student Details
    var e_data = document.createElement("td");
    e_row.appendChild(e_data);

    // Name
    const e_name = document.createElement("p");
    e_name.innerText = "Name: " + document.getElementById("name").value;
    e_data.appendChild(e_name);

    // Gender
    const e_gender = document.createElement("p");
    var e_radio = document.getElementsByName("gender");
    for (i = 0; i < e_radio.length; i++) {
        if (e_radio[i].checked) {
            e_gender.innerText = "Gender: " + e_radio[i].value;
        }
    }
    e_data.appendChild(e_gender);

    // Email
    const e_email = document.createElement("p");
    e_email.innerText = "Email: " + document.getElementById("email").value;
    e_data.appendChild(e_email);

    // Phone
    const e_phone = document.createElement("p");
    e_phone.innerText = "Phone: " + document.getElementById("phone").value;
    e_data.appendChild(e_phone);

    // DOB
    const e_dob = document.createElement("p");
    e_dob.innerText = "DOB: " + document.getElementById("dob").value;
    e_data.appendChild(e_dob);

    // Course
    const e_course = document.createElement("p");
    e_course.innerText = "Course: " + document.getElementById("course").value;
    e_data.appendChild(e_course);

    // Address
    const e_address = document.createElement("p");
    e_address.innerText = "Address: " + document.getElementById("address").value;
    e_data.appendChild(e_address);

    // Website
    const e_website = document.createElement("p");
    const e_link = document.createElement("a");
    e_link.href = document.getElementById("website").value;
    e_link.innerText = document.getElementById("website").value;
    e_link.target = "_blank";
    e_website.appendChild(e_link);
    e_data.appendChild(e_website);

    // Skills
    const e_skills = document.createElement("p");
    var e_checkbox = document.getElementsByName("skills");
    let skills = [];
    for (i = 0; i < e_checkbox.length; i++) {
        if (e_checkbox[i].checked) {
            skills.push(e_checkbox[i].value);
        }
    }
    e_skills.innerText = "Skills: " + skills.join(", ");
    e_data.appendChild(e_skills);

    // Student Image
    var e_image = document.createElement("td");
    var e_img = document.createElement("img");
    e_img.src = uploaded_img_src;
    e_img.style.width = "100px";
    e_img.style.height = "100px";
    e_img.style.borderRadius = "10px";
    e_image.appendChild(e_img);
    e_row.appendChild(e_image);
});

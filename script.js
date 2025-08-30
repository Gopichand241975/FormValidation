const form = document.getElementById("userForm");

form.addEventListener("submit", function(e) {
  e.preventDefault();
  let validForm = true;

  document.querySelectorAll(".msg").forEach(el => el.textContent = "");

  const fullName = document.getElementById("fullname").value.trim();
  if(fullName.length === 0) {
    document.getElementById("nameMsg").textContent = "Please enter your name.";
    validForm = false;
  }

  const email = document.getElementById("userEmail").value.trim();
  const pattern = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;
  if(email === "") {
    document.getElementById("emailMsg").textContent = "Email cannot be empty.";
    validForm = false;
  } else if(!pattern.test(email)) {
    document.getElementById("emailMsg").textContent = "Invalid email format.";
    validForm = false;
  }

  const pwd = document.getElementById("pwd").value;
  if(pwd === "") {
    document.getElementById("pwdMsg").textContent = "Password is required.";
    validForm = false;
  } else if(pwd.length < 6) {
    document.getElementById("pwdMsg").textContent = "At least 6 characters needed.";
    validForm = false;
  }

  const rePwd = document.getElementById("rePwd").value;
  if(rePwd !== pwd || rePwd === "") {
    document.getElementById("rePwdMsg").textContent = "Passwords do not match.";
    validForm = false;
  }

  const note = document.getElementById("note").value.trim();
  if(note === "") {
    document.getElementById("noteMsg").textContent = "Message cannot be blank.";
    validForm = false;
  }

  if(validForm) {
    alert("Form submitted successfully 🎉");
    form.reset();
  }
});

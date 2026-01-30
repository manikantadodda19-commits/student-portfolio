function showMessage() {
  alert("Thank you for visiting my portfolio!");
}

function validateForm() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;
  let formMessage = document.getElementById("formMessage");

  if (name === "" || email === "" || message === "") {
    formMessage.style.color = "red";
    formMessage.innerText = "Please fill all fields!";
    return false;
  } else {
    formMessage.style.color = "green";
    formMessage.innerText = "Message sent successfully!";
    return false; // prevent refresh for lab demo
  }
}

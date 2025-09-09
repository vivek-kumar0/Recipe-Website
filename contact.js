document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const data = {
      name: document.getElementById("name").value.trim(),
      email: document.getElementById("email").value.trim(),
      subject: document.getElementById("subject").value.trim(),
      message: document.getElementById("message").value.trim(),
    };

    fetch("contact.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
      .then((res) => res.text())
      .then((response) => {
        document.getElementById("responseMsg").textContent = response;
        document.getElementById("contactForm").reset();
      })
      .catch((err) => {
        console.error("Error:", err);
        document.getElementById("responseMsg").textContent = "An error occurred. Please try again.";
      });
  });
});

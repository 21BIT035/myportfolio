document.getElementById('downloadResumeBtn').addEventListener('click', function() {
  // Change 'My_Resume.pdf' to your actual resume file name if different
  const link = document.createElement('a');
  link.href = 'Santhosh_Resume.pdf';
  link.download = 'Santhosh_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
});

document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault(); // stop form from submitting normally

    emailjs.send("service_i6mr61g","template_9s8y8va",{
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      subject: document.getElementById("subject").value,
      message: document.getElementById("message").value
    })
    .then(() => {
      document.querySelector(".sent-message").style.display = "block";
    }, (error) => {
      document.querySelector(".error-message").innerText = "Failed to send: " + error.text;
    });
  });

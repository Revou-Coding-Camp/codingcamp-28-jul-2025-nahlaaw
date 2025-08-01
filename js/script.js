document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const currentTime = document.getElementById("currentTime");
  const submittedData = document.getElementById("submittedData");

  const updateTime = () => {
    const now = new Date();
    currentTime.textContent = `Current time: ${now.toString()}`;
  };

  updateTime(); // set time on load

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const dob = document.getElementById("dob").value;
    const gender = form.querySelector("input[name='gender']:checked")?.value;
    const message = document.getElementById("message").value;

    submittedData.innerHTML = `
      <p><strong>Nama:</strong> ${name}</p>
      <p><strong>Tanggal Lahir:</strong> ${dob}</p>
      <p><strong>Jenis Kelamin:</strong> ${gender}</p>
      <p><strong>Pesan:</strong> ${message}</p>
    `;

    form.reset();
    updateTime();
  });
});

const modalForm = document.getElementById("modalForm");
const submittedDataDiv = document.getElementById("submittedData");
const myModalEl = document.getElementById('myModal');
const modal = bootstrap.Modal.getOrCreateInstance(myModalEl);

modalForm.addEventListener("submit", function(e) {
  e.preventDefault();

  // Get input values
  const name = document.getElementById("nameInput").value;
  const email = document.getElementById("emailInput").value;

  // Display data dynamically
  submittedDataDiv.innerHTML = `
    <h4>Submitted Data:</h4>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
  `;

  // Close modal
  modal.hide();

  // Reset form
  modalForm.reset();
});

/*
  Checks how many missing fields there are if they are required to be filled.
 */
function checkMissing() {
  const requiredFields = document.querySelectorAll('.required');
  let missing = 0;

  // Loop through each of our elements and check if they are empty
  requiredFields.forEach((formElement) => {
    const value = formElement.value;
    if (value.length == 0) {
      missing++;
    }
  });

  const counter = document.getElementById('missing-count');
  if (missing > 0 && missing < 2) {
      counter.textContent = `There is an incomplete required field.`;
  }
  else if (missing > 1) {
    counter.textContent = `There are ${missing} required fields that are incomplete.`;
  } 
  else {
    counter.textContent = 'Form was submitted successfully, expect a response in 1-2 business days.';
  }

  return missing;
}

/*
  Ensures the email field has at least 8 characters, otherwise it will show red.
 */
function validateEmail() {
  const emailFormElement = document.getElementById('email');
  const emailValue = emailFormElement.value;
  const isValid = emailValue.length >= 8;

  if (emailValue.length < 8) {
    emailFormElement.classList.add('invalid');
  } 
  else {
    emailFormElement.classList.remove('invalid');
  }

  return isValid;
}

/*
  Handles submission by validating all fields before submitting.
 */
function handleSubmit() {
  const missing = checkMissing();
  const emailOk = validateEmail();

  if (missing > 0 || !emailOk) {
    let reason = [];
    if (missing > 0) reason.push(`you fill the ${missing} required field(s)`);
    if (!emailOk) reason.push('you use a valid email (min. 8 characters)');
    alert(`Please ensure that ${reason.join(' and ')}.`);
    return false;
  }

  // Yippee! We made it
  alert('Form submitted successfully!');
  return true;
}

/*
  Uses a listener to run handleSubmit if the Submit button is clicked
*/
document.addEventListener('DOMContentLoaded', function() {
  const btn = document.getElementById('submitBtn');
  const form = document.getElementById('contact-form');

  btn.addEventListener('click', function(e) {
    const ok = handleSubmit();
  });
});

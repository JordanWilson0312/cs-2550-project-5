const stateAbbreviations = ["AK","AL","AR","AZ","CA","CO","CT","DC","DE","FL","GA","HI","IA","ID","IL","IN","KS","KY","LA","MA","MD","ME","MI","MN","MO","MS","MT","NC","ND","NE","NH","NJ","NM","NV","NY","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VA","VT","WA","WI","WV","WY"]
;

const zipRegex = /^\d{5}(-\d{4})?$/;
const phoneRegex = /^\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setElementValidity(id, valid, message) {
  const input = document.getElementById(id);
  const errorDiv = input.nextElementSibling;
  input.classList.add("was-validated");
  input.setCustomValidity(valid ? "" : message);
  errorDiv.textContent = valid ? "" : message;
  errorDiv.style.display = valid ? "none" : "block";
}

function checkRequired(id, message) {
  const input = document.getElementById(id);
  const valid = input.value.trim() !== "";
  setElementValidity(id, valid, message);
  return valid;
}

function checkFormat(id, message, regex) {
  const input = document.getElementById(id);
  const valid = regex.test(input.value.trim());
  setElementValidity(id, valid, message);
  return valid;
}

function validateState(id, message) {
  const input = document.getElementById(id);
  const valid = stateAbbreviations.includes(input.value.trim().toUpperCase());
  setElementValidity(id, valid, message);
  return valid;
}

function validateForm() {
  let valid = true;
  valid &= checkRequired("firstName","First name required");
  valid &= checkRequired("lastName","Last name required");
  valid &= checkRequired("address","Address required");
  valid &= checkRequired("city","City required");
  valid &= validateState("state","Invalid state abbreviation");
  valid &= checkFormat("zip","Invalid zip format",zipRegex);
  valid &= checkFormat("phone","Invalid phone format",phoneRegex);
  valid &= checkFormat("email","Invalid email format",emailRegex);

  const sources = document.querySelectorAll("input[name='source']:checked");
  const sourceValid = sources.length > 0;
  const errorDiv = document.querySelector("#visitorForm .form-group .errorMsg"); 
  errorDiv.textContent = sourceValid ? "" : "Select at least one option";
  errorDiv.style.display = sourceValid ? "none" : "block";
  valid &= sourceValid;


  return !!valid;
}

const categoryRadios = document.querySelectorAll(".category-status"); // Any / Custom
const categoryCheckboxes = document.querySelectorAll(".category");    // all checkboxes
const container = document.querySelector(".first-box"); 

// Border 
function checkCategoryBorder() {
  const isCustom = document.querySelector("#Custom").checked;
  const anyChecked = Array.from(categoryCheckboxes).some(cb => cb.checked); //Array, for know at least one checkbox is check?

  if (isCustom && !anyChecked) {
    container.style.borderColor = "red";
  } else {
    container.style.borderColor = "";
  }
}

// Enable and disable of checkboxes function
function toggleCategoryCheckboxes(enabled) {
  categoryCheckboxes.forEach(cb => {
    cb.disabled = !enabled; // if enabled = false checkbox will be disable
    if (!enabled) cb.checked = false; // when checkbox disable checked mark will be off
  });
  if (!enabled) container.style.borderColor = ""; // when any choosen make border normal
}

// when one of the radio button change
categoryRadios.forEach(radio => {
  radio.addEventListener("change", () => {
    const isAny = document.querySelector("#Any").checked;
    const isCustom = document.querySelector("#Custom").checked;
    console.log(isAny , isCustom)
    if (isAny) toggleCategoryCheckboxes(false); //disable
    if (isCustom) {
      toggleCategoryCheckboxes(true);  // enable
      setTimeout(checkCategoryBorder , 0);
      
    }
  });
});

// when one of the check boxes change
categoryCheckboxes.forEach(cb => {
  cb.addEventListener("change", checkCategoryBorder);
});


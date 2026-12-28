function addRecommendation() {
  const input = document.getElementById("new_recommendation");
  const message = input.value.trim();

  if (message !== "") {
    console.log("New recommendation added");

    const element = document.createElement("div");
    element.setAttribute("class", "recommendation");
    element.innerHTML = `<span>&#8220;</span>${message}<span>&#8221;</span>`;

    document.getElementById("all_recommendations").appendChild(element);

    input.value = "";
    showPopup(true);
  }
}

function showPopup(bool) {
  const popup = document.getElementById("popup");
  if (bool) {
    popup.style.display = "block";
  } else {
    popup.style.display = "none";
  }
}
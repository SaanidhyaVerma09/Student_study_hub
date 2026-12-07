// 1. DARK MODE TOGGLE
const themeBtn = document.getElementById("theme-btn");

themeBtn.addEventListener("click", function () {
  // Adds or removes the "dark" class on the <body> tag
  document.body.classList.toggle("dark");

  // Updates button text
  if (document.body.classList.contains("dark")) {
    themeBtn.textContent = "Light Mode";
  } else {
    themeBtn.textContent = "Dark Mode";
  }
});

// 2. SIMPLE LIVE SEARCH
const searchBox = document.getElementById("search-box");
const items = document.querySelectorAll(".searchable");

searchBox.addEventListener("input", function () {
  const query = searchBox.value.toLowerCase();

  // Loop through every card/FAQ item
  items.forEach(function (item) {
    const text = item.textContent.toLowerCase();

    // Show item if it matches the search text, otherwise hide it
    if (text.includes(query)) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
});

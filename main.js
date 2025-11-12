// Dark mode toggle
const toggleBtn = document.getElementById("mode-toggle");
if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    toggleBtn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
  });
}

// Search Filter
const searchBox = document.getElementById("searchBox");
if (searchBox) {
  const posts = document.querySelectorAll(".blog-post");
  searchBox.addEventListener("keyup", (e) => {
    const term = e.target.value.toLowerCase();
    posts.forEach(post => {
      const title = post.querySelector("h2").textContent.toLowerCase();
      post.style.display = title.includes(term) ? "block" : "none";
    });
  });
}

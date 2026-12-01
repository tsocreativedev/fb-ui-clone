
document.addEventListener("DOMContentLoaded", () => {
  const settingsMenu = document.getElementById("settings-menu");
  const profileBox = document.getElementById("profile-pix-box");
  const darkBtn = document.getElementById("dark-btn");
  const postInput = document.getElementById("post-input");
  const publishBtn = document.getElementById("publish-post-btn");
  const feedPosts = document.getElementById("feed-posts");
  const toggleAdBtn = document.getElementById("toggle-ad-btn");
  const adBox = document.getElementById("ad-box");
  const toggleChatBtn = document.getElementById("toggle-chat-btn");
  const contactsList = document.getElementById("contacts-list");
  const navTabs = document.querySelectorAll(".middle-section-icon-linkbox");

  // 1. Toggle Settings Dropdown
  profileBox.addEventListener("click", (e) => {
    e.stopPropagation();
    settingsMenu.classList.toggle("settings-menu-height");
  });

  document.addEventListener("click", (e) => {
    if (!settingsMenu.contains(e.target) && !profileBox.contains(e.target)) {
      settingsMenu.classList.remove("settings-menu-height");
    }
  });

  // 2. Dark Mode with LocalStorage Persistence
  const applyTheme = (theme) => {
    if (theme === "dark") {
      document.body.classList.add("dark-theme");
      darkBtn.classList.add("dark-btn-on");
    } else {
      document.body.classList.remove("dark-theme");
      darkBtn.classList.remove("dark-btn-on");
    }
  };

  const savedTheme = localStorage.getItem("fb-theme") || "light";
  applyTheme(savedTheme);

  darkBtn.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-theme");
    darkBtn.classList.toggle("dark-btn-on", isDark);
    localStorage.setItem("fb-theme", isDark ? "dark" : "light");
  });

  // 3. Active Tab Highlighting in Top Nav
  navTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      navTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
    });
  });

  // 4. Create New Post Dynamically
  publishBtn.addEventListener("click", () => {
    const text = postInput.value.trim();
    if (!text) return;

    const article = document.createElement("article");
    article.className = "post-content-box card";
    article.innerHTML = `
            <div class="post-header">
                <div class="post-author">
                    <img class="profile-pix" src="Images/pictures/my-profile-picture.jpg" alt="Tiamiyu Sodiq">
                    <div class="post-content-info">
                        <p class="name">Tiamiyu Sodiq</p>
                        <span>Just now</span>
                    </div>
                </div>
                <button class="post-more-btn" type="button" aria-label="More options">•••</button>
            </div>
            <p class="post-text"></p>
            <div class="post-content-below-details">
                <div class="post-content-below-icon">
                    <button class="reaction-btn" type="button"><img src="Images/icons/love.png" alt="Like"> <span class="count">0</span></button>
                    <button class="reaction-btn" type="button"><img src="Images/icons/app-icon.png" alt="Comment"> <span>0</span></button>
                    <button class="reaction-btn" type="button"><img src="Images/icons/home-icon.png" alt="Share"> <span>0</span></button>
                </div>
                <div class="post-rightside-profile">
                    <img class="profile-image" src="Images/pictures/my-profile-picture.jpg" alt="">
                    <img class="drop-icon" src="Images/icons/save-fill.png" alt="">
                </div>
            </div>
        `;
    article.querySelector(".post-text").textContent = text;
    feedPosts.prepend(article);
    postInput.value = "";
  });

  // 5. Interactive Like Counter (Event Delegation)
  feedPosts.addEventListener("click", (e) => {
    const btn = e.target.closest(".reaction-btn");
    if (!btn) return;
    const countEl = btn.querySelector(".count");
    if (!countEl) return;

    let count = parseInt(countEl.textContent, 10);
    if (btn.classList.toggle("liked")) {
      countEl.textContent = count + 1;
    } else {
      countEl.textContent = count - 1;
    }
  });

  // 6. Toggle Right Sidebar Ad & Contacts
  if (toggleAdBtn && adBox) {
    toggleAdBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const hidden = adBox.style.display === "none";
      adBox.style.display = hidden ? "block" : "none";
      toggleAdBtn.textContent = hidden ? "Close" : "Show";
    });
  }

  if (toggleChatBtn && contactsList) {
    toggleChatBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const hidden = contactsList.style.display === "none";
      contactsList.style.display = hidden ? "block" : "none";
      toggleChatBtn.textContent = hidden ? "Hide Chat" : "Show Chat";
    });
  }
});


let logOut = document.getElementById('logout-btn');
logOut.onclick = function () {

  window.location.href = 'login.html';
  console.log('Successful');
}

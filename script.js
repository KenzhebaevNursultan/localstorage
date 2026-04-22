const getJSON = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const setJSON = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

// HW1
const hw1Name = document.getElementById("hw1-name");
const hw1Greet = document.getElementById("hw1-greet");
const hw1Output = document.getElementById("hw1-output");

const showGreeting = () => {
  const name = hw1Name.value.trim();
  if (!name) {
    hw1Output.textContent = "Введите имя";
    return;
  }

  hw1Output.textContent = `Привет, ${name}!`;
};

hw1Greet.addEventListener("click", showGreeting);
hw1Name.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    showGreeting();
  }
});

// HW2
const HW2_LIKES_KEY = "hw2_likes";
const HW2_DISLIKES_KEY = "hw2_dislikes";

const hw2LikeBtn = document.getElementById("hw2-like");
const hw2DislikeBtn = document.getElementById("hw2-dislike");
const hw2ResetBtn = document.getElementById("hw2-reset");
const hw2LikeCount = document.getElementById("hw2-like-count");
const hw2DislikeCount = document.getElementById("hw2-dislike-count");

let hw2Likes = Number(localStorage.getItem(HW2_LIKES_KEY) ?? 0);
let hw2Dislikes = Number(localStorage.getItem(HW2_DISLIKES_KEY) ?? 0);

const renderVotes = () => {
  hw2LikeCount.textContent = hw2Likes;
  hw2DislikeCount.textContent = hw2Dislikes;
};

hw2LikeBtn.addEventListener("click", () => {
  hw2Likes += 1;
  localStorage.setItem(HW2_LIKES_KEY, String(hw2Likes));
  renderVotes();
});

hw2DislikeBtn.addEventListener("click", () => {
  hw2Dislikes += 1;
  localStorage.setItem(HW2_DISLIKES_KEY, String(hw2Dislikes));
  renderVotes();
});

hw2ResetBtn.addEventListener("click", () => {
  hw2Likes = 0;
  hw2Dislikes = 0;
  localStorage.removeItem(HW2_LIKES_KEY);
  localStorage.removeItem(HW2_DISLIKES_KEY);
  renderVotes();
});

renderVotes();

// HW3
const HW3_TASKS_KEY = "hw3_tasks";

const hw3Input = document.getElementById("hw3-input");
const hw3AddBtn = document.getElementById("hw3-add");
const hw3List = document.getElementById("hw3-list");
const hw3Empty = document.getElementById("hw3-empty");

let hw3Tasks = getJSON(HW3_TASKS_KEY, []);

const saveTasks = () => {
  setJSON(HW3_TASKS_KEY, hw3Tasks);
};

const renderTasks = () => {
  hw3List.innerHTML = "";
  hw3Empty.classList.toggle("hidden", hw3Tasks.length > 0);

  hw3Tasks.forEach((task, index) => {
    const item = document.createElement("li");
    item.className = "task-item";

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task;

    const removeBtn = document.createElement("button");
    removeBtn.className = "icon-btn";
    removeBtn.type = "button";
    removeBtn.textContent = "✕";
    removeBtn.addEventListener("click", () => {
      hw3Tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    });

    item.append(text, removeBtn);
    hw3List.appendChild(item);
  });
};

const addTask = () => {
  const value = hw3Input.value.trim();
  if (!value) return;

  hw3Tasks.push(value);
  saveTasks();
  hw3Input.value = "";
  renderTasks();
};

hw3AddBtn.addEventListener("click", addTask);
hw3Input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTask();
  }
});

renderTasks();

// HW4
const HW4_PROFILE_KEY = "hw4_profile";

const hw4Name = document.getElementById("hw4-name");
const hw4City = document.getElementById("hw4-city");
const hw4Age = document.getElementById("hw4-age");
const hw4Save = document.getElementById("hw4-save");
const hw4Clear = document.getElementById("hw4-clear");
const hw4Avatar = document.getElementById("hw4-avatar");
const hw4PreviewName = document.getElementById("hw4-preview-name");
const hw4PreviewCity = document.getElementById("hw4-preview-city");
const hw4PreviewAge = document.getElementById("hw4-preview-age");

const updateProfileCard = (user) => {
  const name = (user.name ?? "").trim();
  const city = (user.city ?? "").trim();
  const age = (user.age ?? "").toString().trim();

  hw4Avatar.textContent = name ? name[0].toUpperCase() : "?";
  hw4PreviewName.textContent = name || "—";
  hw4PreviewCity.textContent = city ? `🏙 ${city}` : "🏙 —";
  hw4PreviewAge.textContent = age ? `🎂 ${age}` : "🎂 —";
};

const fillProfileInputs = (user) => {
  hw4Name.value = user.name ?? "";
  hw4City.value = user.city ?? "";
  hw4Age.value = user.age ?? "";
};

const savedProfile = getJSON(HW4_PROFILE_KEY, null);
if (savedProfile) {
  fillProfileInputs(savedProfile);
  updateProfileCard(savedProfile);
} else {
  updateProfileCard({});
}

hw4Save.addEventListener("click", () => {
  const user = {
    name: hw4Name.value.trim(),
    city: hw4City.value.trim(),
    age: hw4Age.value.trim(),
  };

  setJSON(HW4_PROFILE_KEY, user);
  updateProfileCard(user);
});

hw4Clear.addEventListener("click", () => {
  localStorage.removeItem(HW4_PROFILE_KEY);
  fillProfileInputs({});
  updateProfileCard({});
});

// HW6
const HW6_NOTES_KEY = "hw6_notes";

const hw6Title = document.getElementById("hw6-title");
const hw6Body = document.getElementById("hw6-body");
const hw6Add = document.getElementById("hw6-add");
const hw6Count = document.getElementById("hw6-count");
const hw6List = document.getElementById("hw6-list");

let hw6Notes = getJSON(HW6_NOTES_KEY, []);

const saveNotes = () => {
  setJSON(HW6_NOTES_KEY, hw6Notes);
};

const renderNotes = () => {
  hw6Count.textContent = hw6Notes.length;
  hw6List.innerHTML = "";

  if (hw6Notes.length === 0) {
    const empty = document.createElement("p");
    empty.className = "hint-line";
    empty.textContent = "Заметок пока нет";
    hw6List.appendChild(empty);
    return;
  }

  hw6Notes.forEach((note) => {
    const card = document.createElement("div");
    card.className = "note-item";

    const content = document.createElement("div");
    content.className = "note-content";

    const title = document.createElement("strong");
    title.textContent = note.title;

    const body = document.createElement("p");
    body.textContent = note.body || "Без текста";

    const date = document.createElement("small");
    date.textContent = note.date;

    content.append(title, body, date);

    const removeBtn = document.createElement("button");
    removeBtn.className = "icon-btn";
    removeBtn.type = "button";
    removeBtn.textContent = "✕";
    removeBtn.addEventListener("click", () => {
      hw6Notes = hw6Notes.filter((item) => item.id !== note.id);
      saveNotes();
      renderNotes();
    });

    card.append(content, removeBtn);
    hw6List.appendChild(card);
  });
};

hw6Add.addEventListener("click", () => {
  const title = hw6Title.value.trim();
  const body = hw6Body.value.trim();

  if (!title) {
    hw6Title.focus();
    return;
  }

  hw6Notes.unshift({
    id: Date.now(),
    title,
    body,
    date: new Date().toLocaleDateString("ru-RU"),
  });

  saveNotes();
  hw6Title.value = "";
  hw6Body.value = "";
  renderNotes();
});

renderNotes();

// --- 1. DATA STATE ---
let categories = ["All Tasks", "Work", "Study", "Personal", "Health"];

// Priority Levels Configuration
const priorityOrder = [
  "Urgent",
  "High Priority",
  "Important",
  "Low Priority",
  "Quick Tasks (≤5 min)",
];
const priorityColors = {
  Urgent: "var(--urgent-red)",
  "High Priority": "#ff9800",
  Important: "#2481cc",
  "Low Priority": "#8e969c",
  "Quick Tasks (≤5 min)": "#4caf50",
};

let allTasks = [
  {
    cat: "Work",
    title: "Finish API Integration",
    status: "Due Today",
    priority: "Urgent",
    color: priorityColors["Urgent"],
  },
  {
    cat: "Work",
    title: "Code Review",
    status: "Due Tomorrow",
    priority: "Important",
    color: priorityColors["Important"],
  },
  {
    cat: "Study",
    title: "Read React Docs",
    status: "11:00 AM",
    priority: "High Priority",
    color: priorityColors["High Priority"],
  },
  {
    cat: "Personal",
    title: "Fix Login Bug",
    status: "Pending",
    priority: "Low Priority",
    color: priorityColors["Low Priority"],
  },
  {
    cat: "Health",
    title: "Morning Run",
    status: "Friday",
    priority: "Quick Tasks (≤5 min)",
    color: priorityColors["Quick Tasks (≤5 min)"],
  },
];

let currentCategory = "All Tasks";

// --- 2. ELEMENT SELECTORS ---
const sidebar = document.getElementById("side-bar");
const overlay = document.getElementById("overlay");
const menuBtn = document.getElementById("menuBtn");
const addTaskBtn = document.getElementById("addTaskBtn");
const addCategoryBtn = document.querySelector(
  ".sidebar-menu .menu-item:nth-child(2)"
);

const modal = document.getElementById("customModal");
const modalInput = document.getElementById("modalInput");
const modalConfirm = document.getElementById("modalConfirm");
const modalCancel = document.getElementById("modalCancel");
const modalTitle = document.getElementById("modalTitle");

let modalAction = null;

// --- 3. MODAL SYSTEM ---
function openModal(title, isPassword, onConfirm) {
  modalTitle.innerText = title;
  modalInput.type = isPassword ? "password" : "text";
  modalInput.value = "";
  modal.style.display = "flex";
  modalInput.focus();
  modalAction = onConfirm;
}

modalCancel.onclick = () => {
  modal.style.display = "none";
};
modalConfirm.onclick = () => {
  if (modalAction) modalAction(modalInput.value);
  modal.style.display = "none";
};

// --- 4. CORE UI RENDERING ---
function renderUI() {
  // A. Desktop Sidebar
  document.getElementById("side-nav").innerHTML = categories
    .map(
      (cat) => `
    <div class="nav-item ${
      cat === currentCategory ? "active" : ""
    }" onclick="switchCategory('${cat}')" style="display: flex; justify-content: space-between; align-items: center;">
      <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap; flex: 1;">${cat}</span>
      ${
        cat !== "All Tasks"
          ? `<span class="delete-cat" onclick="deleteCategory(event, '${cat}')">×</span>`
          : ""
      }
    </div>
  `
    )
    .join("");

  // B. Mobile Tabs
  const mobileTabs = document.getElementById("mobile-tabs");
  if (mobileTabs) {
    mobileTabs.innerHTML = categories
      .map(
        (cat) => `
      <span class="tab" onclick="switchCategory('${cat}')" style="display: inline-flex; align-items: center; gap: 8px; padding: 8px 12px; border-radius: 20px; ${
          cat === currentCategory
            ? "color: var(--tg-blue); border-bottom: 2px solid var(--tg-blue); font-weight: bold; background: rgba(36, 129, 204, 0.1);"
            : "color: #666;"
        }">
        <span style="white-space: nowrap;">${cat}</span>
        ${
          cat !== "All Tasks"
            ? `<b class="delete-cat" onclick="deleteCategory(event, '${cat}')" style="font-size:1.1rem; color:#ff4d4d; cursor:pointer;">×</b>`
            : ""
        }
      </span>
    `
      )
      .join("");
  }

  // C. Task List with Priority Grouping
  const filtered = allTasks.filter(
    (t) => currentCategory === "All Tasks" || t.cat === currentCategory
  );
  let taskContainerHTML = "";

  priorityOrder.forEach((prio) => {
    const tasksInPrio = filtered.filter((t) => t.priority === prio);
    if (tasksInPrio.length > 0) {
      // Priority Header
      taskContainerHTML += `
        <div style="padding: 12px 20px; font-size: 0.75rem; font-weight: bold; color: var(--tg-blue); background: var(--tg-bg-gray); text-transform: uppercase; letter-spacing: 0.5px;">
          ${prio}
        </div>`;

      // Tasks in this Priority
      taskContainerHTML += tasksInPrio
        .map(
          (t) => `
        <div class="task-item" onclick="showTask('${t.title}')" style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--tg-border);">
          <div style="display: flex; align-items: center; gap: 12px; flex: 1; min-width: 0;">
            <div class="dot" style="background: ${t.color}; width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0;"></div>
            <div style="min-width: 0;">
              <div style="font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--text-main);">${t.title}</div>
              <div class="task-meta" style="font-size: 0.85rem; color: var(--text-secondary);">${t.status}</div>
            </div>
          </div>
          <span class="delete-task" onclick="deleteTask(event, '${t.title}')">×</span>
        </div>
      `
        )
        .join("");
    }
  });

  document.getElementById("task-container").innerHTML =
    taskContainerHTML || `<div class="empty-state">No tasks here</div>`;
}

// --- 5. INTERACTION LOGIC ---
function switchCategory(cat) {
  currentCategory = cat;
  sidebar.classList.remove("open");
  overlay.classList.remove("active");
  renderUI();
}

function showTask(title) {
  const task = allTasks.find((t) => t.title === title);
  if (!task) return;
  document.getElementById("detail-content").innerHTML = `
    <span style="background:${task.color}; color:white; padding:4px 12px; border-radius:20px; font-size:0.8rem; font-weight:bold;">${task.priority}</span>
    <h1 style="margin: 15px 0;">${task.title}</h1>
    <p>Category: ${task.cat}</p>
    <p style="color: var(--text-secondary);">Status: ${task.status}</p>
  `;
  if (window.innerWidth <= 850)
    document.getElementById("detail-pane").classList.add("mobile-open");
}

function closeMobileDetail() {
  document.getElementById("detail-pane").classList.remove("mobile-open");
}

// --- 6. ACTION FUNCTIONS ---
function deleteCategory(event, catName) {
  event.stopPropagation();
  openModal(`Delete ${catName}?`, true, (pass) => {
    if (pass === "123456") {
      categories = categories.filter((c) => c !== catName);
      allTasks = allTasks.filter((t) => t.cat !== catName);
      if (currentCategory === catName) currentCategory = "All Tasks";
      renderUI();
    } else {
      alert("Wrong Password!");
    }
  });
}

function deleteTask(event, taskTitle) {
  event.stopPropagation();
  openModal(`Delete Task?`, true, (pass) => {
    if (pass === "123456") {
      allTasks = allTasks.filter((t) => t.title !== taskTitle);
      renderUI();
    } else {
      alert("Wrong Password!");
    }
  });
}

addCategoryBtn.addEventListener("click", () => {
  openModal("Admin Password", true, (pass) => {
    if (pass === "123456") {
      setTimeout(() => {
        openModal("Category Name", false, (name) => {
          if (name) {
            categories.push(name);
            renderUI();
          }
        });
      }, 300);
    }
  });
});

addTaskBtn.addEventListener("click", () => {
  openModal("Admin Password", true, (pass) => {
    if (pass === "123456") {
      setTimeout(() => {
        openModal("Task Name", false, (title) => {
          if (title) {
            // Priority selection via prompt for version 1
            const choice = prompt(
              "Select Priority:\n1. Urgent\n2. High Priority\n3. Important\n4. Low Priority\n5. Quick Tasks"
            );
            const pMap = {
              1: "Urgent",
              2: "High Priority",
              3: "Important",
              4: "Low Priority",
              5: "Quick Tasks (≤5 min)",
            };
            const prio = pMap[choice] || "Low Priority";

            allTasks.push({
              cat:
                currentCategory === "All Tasks" ? "Personal" : currentCategory,
              title: title,
              status: "Just Added",
              priority: prio,
              color: priorityColors[prio],
            });
            renderUI();
          }
        });
      }, 300);
    }
  });
});

// --- 7. INITIALIZATION ---
menuBtn.onclick = () => {
  sidebar.classList.add("open");
  overlay.classList.add("active");
};
overlay.onclick = () => {
  sidebar.classList.remove("open");
  overlay.classList.remove("active");
};

renderUI();
// version one

// Clock and Date Display
function updateClock() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  
  document.getElementById('clock').textContent = `${hours}:${minutes}:${seconds}`;
}

function updateDate() {
  const now = new Date();
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  const dateString = now.toLocaleDateString('en-US', options);
  
  document.getElementById('date-display').textContent = dateString;
}

function updateGreeting() {
  const userName = localStorage.getItem('userName') || '';
  const hour = new Date().getHours();
  let timeGreeting;
  
  // Update time-based greeting
  if (hour >= 5 && hour < 12) {
    timeGreeting = 'Good Morning';
  } else if (hour >= 12 && hour < 18) {
    timeGreeting = 'Good Afternoon';
  } else {
    timeGreeting = 'Good Night';
  }
  
  document.getElementById('time-greeting').textContent = timeGreeting;
  
  // Update personalized greeting
  let greeting = 'Halo';
  if (userName) {
    greeting += ` ${userName}!`;
  } else {
    greeting += '!';
  }
  
  document.getElementById('greeting').textContent = greeting;
}

// User Name Management
function saveUserName() {
  const nameInput = document.getElementById('name-input');
  const nameForm = document.getElementById('name-form');
  const changeNameBtn = document.getElementById('change-name-btn');
  const newName = nameInput.value.trim();
  
  if (newName !== '') {
    localStorage.setItem('userName', newName);
    updateGreeting();
    nameInput.value = '';
    
    // Hide form and show change button
    nameForm.style.display = 'none';
    changeNameBtn.style.display = 'inline-block';
  }
  
  return false; // Prevent form submission
}

function loadUserName() {
  const userName = localStorage.getItem('userName') || '';
  const nameForm = document.getElementById('name-form');
  const changeNameBtn = document.getElementById('change-name-btn');
  
  if (userName) {
    // User already has a name, hide form and show change button
    nameForm.style.display = 'none';
    changeNameBtn.style.display = 'inline-block';
  } else {
    // First time user, show form
    nameForm.style.display = 'flex';
    changeNameBtn.style.display = 'none';
  }
}

function showNameForm() {
  const nameForm = document.getElementById('name-form');
  const changeNameBtn = document.getElementById('change-name-btn');
  const nameInput = document.getElementById('name-input');
  const currentName = localStorage.getItem('userName') || '';
  
  nameForm.style.display = 'flex';
  changeNameBtn.style.display = 'none';
  nameInput.value = currentName;
  nameInput.focus();
}

document.getElementById('save-name-btn').addEventListener('click', saveUserName);
document.getElementById('change-name-btn').addEventListener('click', showNameForm);
document.getElementById('name-input').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') saveUserName();
});

// Focus Timer
let timerInterval;
let timeLeft = 25 * 60; // 25 minutes in seconds

function updateTimerDisplay() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  document.getElementById('timer-display').textContent = 
    `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

document.getElementById('start-btn').addEventListener('click', () => {
  if (!timerInterval) {
    timerInterval = setInterval(() => {
      if (timeLeft > 0) {
        timeLeft--;
        updateTimerDisplay();
      } else {
        clearInterval(timerInterval);
        timerInterval = null;
        alert('Focus session complete!');
      }
    }, 1000);
  }
});

document.getElementById('stop-btn').addEventListener('click', () => {
  clearInterval(timerInterval);
  timerInterval = null;
});

document.getElementById('reset-btn').addEventListener('click', () => {
  clearInterval(timerInterval);
  timerInterval = null;
  timeLeft = 25 * 60;
  updateTimerDisplay();
});

// Tasks Management
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function renderTasks() {
  const taskList = document.getElementById('task-list');
  taskList.innerHTML = '';
  
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = 'task-item';
    
    // Left side container (checkbox + text)
    const leftDiv = document.createElement('div');
    leftDiv.className = 'task-item-left';
    
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'task-checkbox';
    checkbox.checked = task.completed;
    checkbox.addEventListener('change', () => toggleTask(index));
    
    const span = document.createElement('span');
    span.textContent = task.text;
    if (task.completed) {
      span.style.textDecoration = 'line-through';
      span.style.color = '#999';
    }
    
    leftDiv.appendChild(checkbox);
    leftDiv.appendChild(span);
    
    // Delete button (right side)
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'btn-delete';
    deleteBtn.addEventListener('click', () => deleteTask(index));
    
    li.appendChild(leftDiv);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });
}

function addTask() {
  const input = document.getElementById('task-input');
  const text = input.value.trim();
  
  if (text) {
    // Check if task already exists
    const isDuplicate = tasks.some(task => task.text.toLowerCase() === text.toLowerCase());
    
    if (isDuplicate) {
      alert('Task already exists!');
      return;
    }
    
    tasks.push({ text, completed: false });
    localStorage.setItem('tasks', JSON.stringify(tasks));
    input.value = '';
    renderTasks();
  }
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  localStorage.setItem('tasks', JSON.stringify(tasks));
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  localStorage.setItem('tasks', JSON.stringify(tasks));
  renderTasks();
}

document.getElementById('add-task-btn').addEventListener('click', addTask);
document.getElementById('task-input').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTask();
});

// Quick Links Management
let links = JSON.parse(localStorage.getItem('links')) || [];

function renderLinks() {
  const linksDisplay = document.getElementById('links-display');
  linksDisplay.innerHTML = '';
  
  links.forEach((link, index) => {
    const a = document.createElement('a');
    a.href = link.url;
    a.target = '_blank';
    a.className = 'link-badge';
    
    // Link name text
    const linkText = document.createElement('span');
    linkText.textContent = link.name;
    
    // Delete button with X icon
    const deleteBtn = document.createElement('span');
    deleteBtn.textContent = '×';
    deleteBtn.className = 'link-delete';
    deleteBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      deleteLink(index);
    });
    
    a.appendChild(linkText);
    a.appendChild(deleteBtn);
    linksDisplay.appendChild(a);
  });
}

function addLink() {
  const nameInput = document.getElementById('link-name');
  const urlInput = document.getElementById('link-url');
  const name = nameInput.value.trim();
  const url = urlInput.value.trim();
  
  if (name && url) {
    links.push({ name, url });
    localStorage.setItem('links', JSON.stringify(links));
    nameInput.value = '';
    urlInput.value = '';
    renderLinks();
  }
}

function deleteLink(index) {
  links.splice(index, 1);
  localStorage.setItem('links', JSON.stringify(links));
  renderLinks();
}

document.getElementById('add-link-btn').addEventListener('click', addLink);

// Theme Toggle
function toggleTheme() {
  const body = document.body;
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  
  body.classList.toggle('dark-theme');
  
  // Update button icon
  if (body.classList.contains('dark-theme')) {
    themeToggleBtn.textContent = '☀️';
    localStorage.setItem('theme', 'dark');
  } else {
    themeToggleBtn.textContent = '🌙';
    localStorage.setItem('theme', 'light');
  }
}

// Load saved theme
function loadTheme() {
  const savedTheme = localStorage.getItem('theme');
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-theme');
    themeToggleBtn.textContent = '☀️';
  } else {
    themeToggleBtn.textContent = '🌙';
  }
}

document.getElementById('theme-toggle-btn').addEventListener('click', toggleTheme);

// Initialize
loadTheme();
loadUserName();
updateClock();
updateDate();
updateGreeting();
updateTimerDisplay();
renderTasks();
renderLinks();

// Update clock every second
setInterval(updateClock, 1000);
// Update greeting every minute
setInterval(updateGreeting, 60000);

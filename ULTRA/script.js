// DOM Elements
const loginScreen = document.getElementById('loginScreen');
const signupScreen = document.getElementById('signupScreen');
const chatListScreen = document.getElementById('chatListScreen');
const chatScreen = document.getElementById('chatScreen');
const profileScreen = document.getElementById('profileScreen');
const settingsScreen = document.getElementById('settingsScreen');
const newChatScreen = document.getElementById('newChatScreen');

const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

const chatArea = document.getElementById('chatArea');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const fileInput = document.getElementById('fileInput');

const chatContactName = document.getElementById('chatContactName');
const chatContactAvatar = document.getElementById('chatContactAvatar');
const chatContactStatus = document.getElementById('chatContactStatus');

const currentUserName = document.getElementById('currentUserName');
const currentUserAvatar = document.getElementById('currentUserAvatar');

const profilePic = document.getElementById('profilePic');
const fileName = document.getElementById('fileName');

const profileAvatarLarge = document.getElementById('profileAvatarLarge');
const profileNameDisplay = document.getElementById('profileNameDisplay');
const profilePhoneDisplay = document.getElementById('profilePhoneDisplay');
const profilePhone = document.getElementById('profilePhone');
const aboutInput = document.getElementById('aboutInput');
const changeProfilePic = document.getElementById('changeProfilePic');

const contactSearch = document.getElementById('contactSearch');

// State
let currentUser = null;
let currentChat = null;
let messages = {};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
showScreen('loginScreen');
setupEventListeners();
});

// Screen Navigation
function showScreen(screenId) {
document.querySelectorAll('.screen').forEach(screen => {
screen.classList.remove('active');
});
document.getElementById(screenId).classList.add('active');
}

// Event Listeners
function setupEventListeners() {
// Login Form
loginForm.addEventListener('submit', handleLogin);

// Signup Form
signupForm.addEventListener('submit', handleSignup);

// Profile Picture Upload
profilePic.addEventListener('change', handleProfilePic);

// Message Input
messageInput.addEventListener('input', handleInputChange);
messageInput.addEventListener('keypress', (e) => {
if (e.key === 'Enter') {
sendMessage();
}
});

// File Input
fileInput.addEventListener('change', handleFileUpload);

// Tabs
document.querySelectorAll('.tab').forEach(tab => {
tab.addEventListener('click', handleTabClick);
});
}

// Authentication
function handleLogin(e) {
e.preventDefault();
const phone = document.getElementById('loginPhone').value;
const password = document.getElementById('loginPassword').value;

// Simulate login
currentUser = {
name: 'User',
phone: phone,
avatar: 'https://i.pravatar.cc/150?img=12'
};

updateUserInfo();
showScreen('chatListScreen');
}

function handleSignup(e) {
e.preventDefault();
const name = document.getElementById('signupName').value;
const phone = document.getElementById('signupPhone').value;
const password = document.getElementById('signupPassword').value;

// Simulate signup
currentUser = {
name: name,
phone: phone,
avatar: 'https://i.pravatar.cc/150?img=12'
};

updateUserInfo();
showScreen('chatListScreen');
}

function handleProfilePic(e) {
const file = e.target.files[0];
if (file) {
fileName.textContent = file.name;
}
}

function updateUserInfo() {
if (currentUser) {
currentUserName.textContent = currentUser.name;
currentUserAvatar.querySelector('img').src = currentUser.avatar;
}
}

// Chat Functions
function openChat(contactName) {
currentChat = contactName;
chatContactName.textContent = contactName;
chatContactStatus.textContent = 'online';

// Set contact avatar
const avatars = {
'Morgan AI': 'https://i.pravatar.cc/150?img=12',
'Sarah': 'https://i.pravatar.cc/150?img=5',
'Tech Group': null
};

if (avatars[contactName]) {
chatContactAvatar.src = avatars[contactName];
chatContactAvatar.style.display = 'block';
} else {
chatContactAvatar.style.display = 'none';
}

// Load messages
loadMessages(contactName);
showScreen('chatScreen');
}

function loadMessages(contactName) {
chatArea.innerHTML = '';

if (!messages[contactName]) {
messages[contactName] = [
{
text: 'Hello 👋 Welcome to ULTRA',
type: 'other',
time: getTime()
}
];
}

messages[contactName].forEach(msg => {
createMessageElement(msg.text, msg.type, msg.time);
});

scrollToBottom();
}

function sendMessage() {
const text = messageInput.value.trim();
if (!text) return;

createMessageElement(text, 'me', getTime());

// Save message
if (!messages[currentChat]) {
messages[currentChat] = [];
}
messages[currentChat].push({
text: text,
type: 'me',
time: getTime()
});

messageInput.value = '';
handleInputChange();

// Simulate reply
setTimeout(() => {
simulateReply();
}, 1500);
}

function simulateReply() {
const replies = [
"That sounds awesome 🔥",
"I'm learning more every day 🤖",
"Want me to help you build more features?",
"ULTRA is looking futuristic 🚀",
"Voice and video calling coming soon 📞",
"Great to hear from you! 💜",
"Let's chat more about this 💬"
];

const randomReply = replies[Math.floor(Math.random() * replies.length)];
createMessageElement(randomReply, 'other', getTime());

// Save reply
if (!messages[currentChat]) {
messages[currentChat] = [];
}
messages[currentChat].push({
text: randomReply,
type: 'other',
time: getTime()
});
}

function createMessageElement(text, type, time) {
const msg = document.createElement('div');
msg.classList.add('message', type);
msg.innerHTML = `
${text}
<div class="time">${time} ✓✓</div>
`;

msg.addEventListener('click', () => {
if (confirm('Delete message?')) {
msg.remove();
}
});

chatArea.appendChild(msg);
scrollToBottom();
}

function handleInputChange() {
const hasText = messageInput.value.trim().length > 0;
if (hasText) {
sendBtn.innerHTML = '<i class="fas fa-paper-plane"></i>';
} else {
sendBtn.innerHTML = '<i class="fas fa-microphone"></i>';
}
}

function handleFileUpload(e) {
const file = e.target.files[0];
if (!file) return;

const reader = new FileReader();
reader.onload = function() {
if (file.type.startsWith('image')) {
const imgHtml = `<img src="${reader.result}" class="chat-image">`;
createMessageElement(imgHtml, 'me', getTime());
} else if (file.type.startsWith('video')) {
const videoHtml = `<video controls class="chat-video"><source src="${reader.result}"></video>`;
createMessageElement(videoHtml, 'me', getTime());
}

// Save media message
if (!messages[currentChat]) {
messages[currentChat] = [];
}
messages[currentChat].push({
text: file.type.startsWith('image') ? imgHtml : videoHtml,
type: 'me',
time: getTime()
});
};
reader.readAsDataURL(file);
}

function scrollToBottom() {
chatArea.scrollTop = chatArea.scrollHeight;
}

function getTime() {
const now = new Date();
return now.getHours() + ':' + String(now.getMinutes()).padStart(2, '0');
}

// Tab Navigation
function handleTabClick(e) {
document.querySelectorAll('.tab').forEach(tab => {
tab.classList.remove('active');
});
e.target.classList.add('active');

// Could implement tab content switching here
}

// Voice Recording (placeholder)
function startRecording() {
alert('🎤 Voice recording feature coming soon!');
}

// Call features (placeholder)
document.querySelectorAll('.fa-video, .fa-phone').forEach(icon => {
icon.addEventListener('click', () => {
alert('📞 Voice and video calling coming soon!');
});
});

// Three dots menu functionality
document.querySelectorAll('.fa-ellipsis-v').forEach(menuBtn => {
menuBtn.addEventListener('click', (e) => {
e.stopPropagation();
showMenu(menuBtn);
});
});

// Close menu when clicking outside
document.addEventListener('click', () => {
closeMenu();
});

function showMenu(button) {
closeMenu();
const menu = document.createElement('div');
menu.className = 'dropdown-menu';
menu.innerHTML = `
<div class="menu-item" onclick="handleMenuAction('newChat')">
<i class="fas fa-plus"></i> New chat
</div>
<div class="menu-item" onclick="handleMenuAction('settings')">
<i class="fas fa-cog"></i> Settings
</div>
<div class="menu-item" onclick="handleMenuAction('profile')">
<i class="fas fa-user"></i> Profile
</div>
<div class="menu-item" onclick="handleMenuAction('logout')">
<i class="fas fa-sign-out-alt"></i> Log out
</div>
`;

const rect = button.getBoundingClientRect();
menu.style.position = 'fixed';
menu.style.top = rect.bottom + 'px';
menu.style.right = (window.innerWidth - rect.right) + 'px';
menu.style.zIndex = '1000';

document.body.appendChild(menu);
button.dataset.menuOpen = 'true';
}

function closeMenu() {
const existingMenu = document.querySelector('.dropdown-menu');
if (existingMenu) {
existingMenu.remove();
}
document.querySelectorAll('.fa-ellipsis-v').forEach(btn => {
btn.dataset.menuOpen = 'false';
});
}

function handleMenuAction(action) {
closeMenu();
switch(action) {
case 'newChat':
alert('💬 New chat feature coming soon!');
break;
case 'settings':
alert('⚙️ Settings feature coming soon!');
break;
case 'profile':
alert('👤 Profile feature coming soon!');
break;
case 'logout':
if (confirm('Are you sure you want to log out?')) {
currentUser = null;
currentChat = null;
messages = {};
showScreen('loginScreen');
}
break;
}
}

// Search functionality
document.querySelector('.fa-search').addEventListener('click', () => {
const searchTerm = prompt('Search chats:');
if (searchTerm) {
alert(`🔍 Searching for: ${searchTerm}`);
}
});

// FAB button functionality
document.querySelector('.fab').addEventListener('click', () => {
alert('💬 New chat feature coming soon!');
});
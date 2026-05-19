// =========================
// SCRIPT.JS
// =========================

// =========================
// PACKAGES
// =========================
const packages = [
{
name: "Paris Escape",
price: "$1200",
img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80"
},
{
name: "Dubai Luxury",
price: "$1500",
img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80"
},
{
name: "Maldives Honeymoon",
price: "$1800",
img: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=900&q=80"
}
];

// =========================
// HOTELS
// =========================
const parisHotels = [
{
name: "Hotel Ritz Paris",
price: "$950 / Night",
img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80"
},
{
name: "Le Meurice",
price: "$870 / Night",
img: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=900&q=80"
},
{
name: "Shangri-La Paris",
price: "$1100 / Night",
img: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=900&q=80"
}
];

const dubaiHotels = [
{
name: "Burj Al Arab",
price: "$1500 / Night",
img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80"
},
{
name: "Atlantis The Palm",
price: "$980 / Night",
img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80"
},
{
name: "Address Sky View",
price: "$820 / Night",
img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80"
}
];

const maldivesHotels = [
{
name: "Soneva Jani",
price: "$2000 / Night",
img: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=900&q=80"
},
{
name: "Gili Lankanfushi",
price: "$1700 / Night",
img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80"
},
{
name: "Baros Maldives",
price: "$1400 / Night",
img: "https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?auto=format&fit=crop&w=900&q=80"
}
];

// =========================
// RESTAURANTS
// =========================
const parisRestaurants = [
{
name: "Le Jules Verne",
price: "Luxury Dining",
img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80"
},
{
name: "Epicure Paris",
price: "French Cuisine",
img: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=900&q=80"
},
{
name: "Guy Savoy",
price: "5 Star Restaurant",
img: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80"
}
];

const dubaiRestaurants = [
{
name: "Pierchic",
price: "Seafood Dining",
img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80"
},
{
name: "Nobu Dubai",
price: "Japanese Cuisine",
img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80"
},
{
name: "Atmosphere",
price: "Sky Dining",
img: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80"
}
];

const maldivesRestaurants = [
{
name: "Sea Underwater",
price: "Underwater Dining",
img: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=900&q=80"
},
{
name: "Ithaa Restaurant",
price: "Luxury Seafood",
img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80"
},
{
name: "The Lighthouse",
price: "Romantic Dining",
img: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=900&q=80"
}
];

// =========================
// RENDER FUNCTION
// =========================
function renderCards(data, containerId){

const container = document.getElementById(containerId);

data.forEach(item => {

const card = document.createElement("div");

card.className = "card";

card.innerHTML = `
<img src="${item.img}" alt="${item.name}">
<h3>${item.name}</h3>
<p>${item.price}</p>
<button class="select-btn">Select</button>
`;

container.appendChild(card);

});

}

// =========================
// SHOW DATA
// =========================
renderCards(packages,"packageContainer");

renderCards(parisHotels,"parisHotels");
renderCards(dubaiHotels,"dubaiHotels");
renderCards(maldivesHotels,"maldivesHotels");

renderCards(parisRestaurants,"parisRestaurants");
renderCards(dubaiRestaurants,"dubaiRestaurants");
renderCards(maldivesRestaurants,"maldivesRestaurants");

// =========================
// SELECT BUTTON TOGGLE
// =========================
document.addEventListener("click", function(e){

if(e.target.classList.contains("select-btn")){

if(e.target.innerText === "Select"){

e.target.innerText = "✅ Selected";

e.target.style.background = "#22c55e";

e.target.style.color = "#000";

}
else{

e.target.innerText = "Select";

e.target.style.background = "#38bdf8";

e.target.style.color = "#fff";

}

}

});

// =========================
// THEME TOGGLE
// =========================
document.getElementById("themeBtn")
.addEventListener("click", () => {

document.body.classList.toggle("light");

});

// =========================
// EXPLORE BUTTON
// =========================
document.getElementById("exploreBtn")
.addEventListener("click", () => {

document.getElementById("packages")
.scrollIntoView({
behavior:"smooth"
});

});

// =========================
// LOGIN STATUS
// =========================
let currentUser =
JSON.parse(localStorage.getItem("loggedInUser"));

const userDisplay =
document.getElementById("userDisplay");

const bookingNav =
document.getElementById("myBookingsNav");

function updateHeader(){

const authButtons =
document.querySelector(".auth-buttons");

if(currentUser){

// SHOW USER NAME
userDisplay.innerHTML =
`👤 ${currentUser.name}`;

userDisplay.style.color = "#38bdf8";
userDisplay.style.fontWeight = "bold";

// SHOW MY BOOKINGS
bookingNav.style.display = "inline-block";

// REPLACE LOGIN/SIGNUP WITH SIGNOUT
authButtons.innerHTML = `
<button id="signoutBtn">Sign Out</button>
`;

// SIGNOUT FUNCTION
document.getElementById("signoutBtn")
.addEventListener("click", () => {

localStorage.removeItem("loggedInUser");

currentUser = null;

// RESET UI
updateHeader();

loadBookings();

// OPTIONAL ALERT
alert("✅ Signed Out Successfully");

});

}
else{

// REMOVE USER NAME
userDisplay.innerHTML = "";

// HIDE BOOKINGS
bookingNav.style.display = "none";

// RESTORE ORIGINAL BUTTONS
authButtons.innerHTML = `
<button id="loginOpen">Login</button>
<button id="signupOpen">Sign Up</button>
`;

// LOGIN BUTTON
document.getElementById("loginOpen")
.addEventListener("click", () => {

loginModal.style.display = "flex";

});

// SIGNUP BUTTON
document.getElementById("signupOpen")
.addEventListener("click", () => {

signupModal.style.display = "flex";

});

}

}

updateHeader();

// =========================
// BOOKING FORM
// =========================
const bookingForm =
document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(e){

e.preventDefault();

// CHECK LOGIN
if(!currentUser){

alert("❌ User not signed in");

return;

}

const name =
document.getElementById("name").value.trim();

const email =
document.getElementById("email").value.trim();

const place =
document.getElementById("place").value;

if(name === "" || email === "" || place === ""){

alert("Please fill all details");

return;

}

// CREATE BOOKING
const booking = {
customerName: name,
customerEmail: email,
selectedPackage: place
};

// GET OLD BOOKINGS
let allBookings =
JSON.parse(localStorage.getItem("allBookings")) || [];

// SAVE USER EMAIL
booking.userEmail = currentUser.email;

// PUSH NEW BOOKING
allBookings.push(booking);

// SAVE AGAIN
localStorage.setItem(
"allBookings",
JSON.stringify(allBookings)
);

// SHOW SUCCESS
alert("✅ Booking Confirmed Successfully!");

// RESET
bookingForm.reset();

// REFRESH BOOKING LIST
loadBookings();

});

// =========================
// LOAD BOOKINGS
// =========================
function loadBookings(){

const bookingList =
document.getElementById("bookingList");

bookingList.innerHTML = "";

if(!currentUser) return;

const allBookings =
JSON.parse(localStorage.getItem("allBookings")) || [];

const userBookings =
allBookings.filter(item =>
item.userEmail === currentUser.email
);

if(userBookings.length === 0){

bookingList.innerHTML =
"<p>No bookings yet</p>";

return;

}

userBookings.forEach(item => {

const card =
document.createElement("div");

card.className = "card";

card.innerHTML = `
<h3>${item.selectedPackage}</h3>
<p>${item.customerName}</p>
<p>${item.customerEmail}</p>
`;

bookingList.appendChild(card);

});

}

loadBookings();

// =========================
// LOGIN & SIGNUP MODALS
// =========================
const loginModal =
document.getElementById("loginModal");

const signupModal =
document.getElementById("signupModal");

document.getElementById("loginOpen")
.addEventListener("click", () => {

loginModal.style.display = "flex";

});

document.getElementById("signupOpen")
.addEventListener("click", () => {

signupModal.style.display = "flex";

});

document.getElementById("closeLogin")
.addEventListener("click", () => {

loginModal.style.display = "none";

});

document.getElementById("closeSignup")
.addEventListener("click", () => {

signupModal.style.display = "none";

});

// =========================
// SWITCH LOGIN & SIGNUP
// =========================
document.getElementById("goSignup")
.addEventListener("click", () => {

loginModal.style.display = "none";

signupModal.style.display = "flex";

});

document.getElementById("goLogin")
.addEventListener("click", () => {

signupModal.style.display = "none";

loginModal.style.display = "flex";

});

// =========================
// CLOSE WHEN CLICK OUTSIDE
// =========================
window.addEventListener("click", (e) => {

if(e.target === loginModal){

loginModal.style.display = "none";

}

if(e.target === signupModal){

signupModal.style.display = "none";

}

});

// =========================
// SIGNUP FUNCTION
// =========================
document.getElementById("signupForm")
.addEventListener("submit", (e) => {

e.preventDefault();

const name =
document.getElementById("signupName").value;

const email =
document.getElementById("signupEmail").value;

const password =
document.getElementById("signupPassword").value;

if(name === "" || email === "" || password === ""){

alert("Please fill all signup details");

return;

}

const user = {
name,
email,
password
};

localStorage.setItem(
"tourismUser",
JSON.stringify(user)
);

document.getElementById("signupMessage").innerText =
"✅ Account Created Successfully!";

document.getElementById("signupMessage").style.color =
"#22c55e";

document.getElementById("signupForm").reset();

});

// =========================
// LOGIN FUNCTION
// =========================
document.getElementById("loginForm")
.addEventListener("submit", (e) => {

e.preventDefault();

const email =
document.getElementById("loginEmail").value;

const password =
document.getElementById("loginPassword").value;

const storedUser =
JSON.parse(localStorage.getItem("tourismUser"));

if(
storedUser &&
email === storedUser.email &&
password === storedUser.password
){

// SAVE LOGIN SESSION
localStorage.setItem(
"loggedInUser",
JSON.stringify(storedUser)
);

currentUser = storedUser;

// UPDATE UI
updateHeader();

loadBookings();

document.getElementById("loginMessage").innerText =
`✅ Welcome ${storedUser.name}!`;

document.getElementById("loginMessage").style.color =
"#22c55e";

setTimeout(() => {

loginModal.style.display = "none";

},1500);

}
else{

document.getElementById("loginMessage").innerText =
"❌ Invalid Email or Password";

document.getElementById("loginMessage").style.color =
"red";

}

});
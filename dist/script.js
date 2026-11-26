"use strict";
// Abdullahi Abdi — Lab 11
// Introduction to TypeScript
// ==========================================
// LAB 8 - PREVIOUS JAVASCRIPT FEATURES
// ==========================================
// Part 2 - Variables and Data Types
const studentName = "Ada";
let labsCompleted = 6;
let isEnrolled = false;
labsCompleted = labsCompleted + 1;
console.log(`${studentName} has completed ${labsCompleted} labs.`);
console.log("Enrolled:", isEnrolled);
// ==========================================
// LAB 10 - PART 1: LOCAL STORAGE
// ==========================================
function storageAvailable() {
    try {
        const testKey = "__storage_test__";
        localStorage.setItem(testKey, "test");
        localStorage.removeItem(testKey);
        return true;
    }
    catch (error) {
        console.warn("localStorage is unavailable:", error);
        return false;
    }
}
const canUseStorage = storageAvailable();
function getSavedItem(key) {
    if (!canUseStorage) {
        return null;
    }
    try {
        return localStorage.getItem(key);
    }
    catch (error) {
        console.warn("Could not read storage:", error);
        return null;
    }
}
function saveItem(key, value) {
    if (!canUseStorage) {
        return;
    }
    try {
        localStorage.setItem(key, String(value));
    }
    catch (error) {
        console.warn("Could not save storage:", error);
    }
}
// ==========================================
// LAB 11 - PART 2: TYPED LIKE COUNTER
// ==========================================
const likeBtn = document.querySelector("#like-btn");
const likeCount = document.querySelector("#like-count");
const likeMessage = document.querySelector("#like-message");
const savedLikes = Number(getSavedItem("likes"));
const startingLikes = Number.isFinite(savedLikes) && savedLikes >= 0
    ? savedLikes
    : 0;
const LikeCounter = {
    likes: startingLikes,
    increment() {
        this.likes = this.likes + 1;
        saveItem("likes", this.likes);
        this.render();
    },
    render() {
        if (!likeCount) {
            console.warn("like-count not found on this page");
            return;
        }
        likeCount.textContent = `${this.likes} likes`;
        if (likeMessage) {
            if (this.likes >= 10) {
                likeMessage.textContent =
                    "Wow, thanks for all the likes!";
            }
            else if (this.likes >= 5) {
                likeMessage.textContent =
                    "Glad you like it!";
            }
            else {
                likeMessage.textContent = "";
            }
        }
    }
};
LikeCounter.render();
if (likeBtn) {
    likeBtn.addEventListener("click", function () {
        LikeCounter.increment();
    });
}
else {
    console.warn("like-btn not found on this page");
}
// ==========================================
// LAB 11 - PART 2: TYPED GOALS ARRAY
// ==========================================
const goals = ["HTML", "CSS", "JavaScript", "Git"];
const goalsList = document.querySelector("#goals-list");
if (goalsList) {
    goals.forEach(function (goal) {
        const item = document.createElement("li");
        item.textContent = goal;
        goalsList.appendChild(item);
    });
}
else {
    console.warn("goals-list not found on this page");
}
// ==========================================
// LAB 8 - CONDITIONALS
// ==========================================
// Conditional messages are handled by
// the LikeCounter.render() method above.
// ==========================================
// LAB 10 - PART 2: PERSISTENT DARK MODE
// ==========================================
const themeBtn = document.querySelector("#theme-btn");
if (getSavedItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
}
if (themeBtn) {
    themeBtn.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");
        const isDark = document.body.classList.contains("dark-mode");
        saveItem("theme", isDark ? "dark" : "light");
    });
}
else {
    console.warn("theme-btn not found on this page");
}
// ==========================================
// LAB 8 - TESTING
// ==========================================
console.log("Lab 8 JavaScript loaded successfully.");
// ==========================================
// LAB 9 - ASYNCHRONOUS JAVASCRIPT
// ==========================================
// Part 1 - Synchronous vs. Asynchronous
// Expected execution order: 1, 3, 2.
// Part 2 - Creating a Promise
function getGreetingAfterDelay() {
    return new Promise(function (resolve) {
        setTimeout(function () {
            resolve("Hello from the future!");
        }, 800);
    });
}
// Part 3 - Async/Await
async function showGreeting() {
    const message = await getGreetingAfterDelay();
    console.log(message);
}
showGreeting();
const factBtn = document.querySelector("#fact-btn");
const factDisplay = document.querySelector("#fact-display");
async function loadFact() {
    if (!factDisplay) {
        console.warn("fact-display not found");
        return;
    }
    factDisplay.textContent = "Loading...";
    try {
        const response = await fetch("https://catfact.ninja/fact");
        if (!response.ok) {
            throw new Error("Server responded with an error");
        }
        const data = (await response.json());
        factDisplay.textContent = data.fact;
    }
    catch (error) {
        factDisplay.textContent =
            "Couldn't load a fact right now. Try again.";
        console.error(error);
    }
}
if (factBtn && factDisplay) {
    factBtn.addEventListener("click", loadFact);
}
else {
    console.warn("Cat Fact elements not found.");
}
console.log("Lab 9 JavaScript loaded successfully.");
// ==========================================
// LAB 10 - PART 3: GEOLOCATION API
// ==========================================
const locationBtn = document.querySelector("#location-btn");
const locationDisplay = document.querySelector("#location-display");
if (locationBtn && locationDisplay) {
    locationBtn.addEventListener("click", function () {
        if (!("geolocation" in navigator)) {
            locationDisplay.textContent =
                "Geolocation isn't supported.";
            return;
        }
        locationDisplay.textContent =
            "Requesting your location...";
        navigator.geolocation.getCurrentPosition(function (position) {
            const lat = position.coords.latitude.toFixed(2);
            const lon = position.coords.longitude.toFixed(2);
            locationDisplay.textContent =
                `You're near ${lat}, ${lon}`;
        }, function (error) {
            if (error.code === 1) {
                locationDisplay.textContent =
                    "Location access was denied.";
            }
            else {
                locationDisplay.textContent =
                    "Unable to retrieve your location.";
            }
            console.warn("Geolocation error:", error.message);
        });
    });
}
else {
    console.warn("Location elements not found.");
}
// ==========================================
// LAB 10 - PART 4: FEATURE DETECTION
// ==========================================
// localStorage is checked by storageAvailable().
// Geolocation is checked using navigator.
// API errors are handled with response.ok.
// ==========================================
// LAB 11 - FINAL TESTING
// ==========================================
console.log("Lab 11 TypeScript loaded successfully.");
console.log("Saved likes:", LikeCounter.likes);
console.log("Saved theme:", getSavedItem("theme"));
console.log("Storage available:", canUseStorage);

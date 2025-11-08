"use strict";
// Moral Lesson Project by Ali Hasnain
Object.defineProperty(exports, "__esModule", { value: true });
function getMoralLesson() {
    const lessons = [
        "Honesty is the best policy.",
        "Kindness costs nothing but means everything.",
        "Hard work always pays off.",
        "Respect others if you want to be respected.",
        "Patience is the key to success."
    ];
    // Pick a random lesson
    const randomIndex = Math.floor(Math.random() * lessons.length);
    return lessons[randomIndex];
}
// Main function to show the message
function showLesson() {
    console.log("🌟 Moral Lesson of the Day 🌟");
    console.log("-----------------------------");
    console.log(getMoralLesson());
}
// Run the program
showLesson();
//# sourceMappingURL=index.js.map
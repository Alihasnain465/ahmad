// Moral Lesson Project by Ali Hasnain

function getMoralLesson(): string {
    const lessons: string[] = [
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
function showLesson(): void {
    console.log("🌟 Moral Lesson of the Day 🌟");
    console.log("-----------------------------");
    console.log(getMoralLesson());
}

// Run the program
showLesson();aqah
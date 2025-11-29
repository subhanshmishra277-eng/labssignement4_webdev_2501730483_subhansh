/**
 * Web Dev I Lab Assignment 4: Prompt Quizzer - A Quiz Game
 * * This script runs a simple quiz entirely in the browser console,
 * using prompt() for user input and alert() for immediate feedback.
 * * Objectives met:
 * 1. Stores questions and answers in an array of objects.
 * 2. Uses a function to encapsulate quiz logic.
 * 3. Uses a for loop to iterate through questions.
 * 4. Normalizes user input using toLowerCase() and trim().
 * 5. Tracks and displays the final score.
 */

// 1. Quiz Questions Array
const quizQuestions = [
    {
        question: "What does HTML stand for?",
        answer: "hyper text markup language"
    },
    {
        question: "Which language is used for styling web pages?",
        answer: "css"
    },
    {
        question: "Which JavaScript method is used to remove whitespace from both ends of a string?",
        answer: "trim"
    },
    {
        question: "What year was JavaScript first released? (Numeric year)",
        answer: "1995"
    },
    {
        question: "The two primary layout modules in modern CSS are Flexbox and what other system?",
        answer: "grid"
    }
    // You can easily add more questions here!
];

// 2. Function to Run the Quiz
function runQuiz() {
    // 3. Score Initialization
    let score = 0;
    const totalQuestions = quizQuestions.length;

    alert(`Welcome to the Prompt Quizzer! You have ${totalQuestions} questions.`);

    // 4. Loop Through Questions
    for (let i = 0; i < totalQuestions; i++) {
        const currentQ = quizQuestions[i];

        // 5. Prompt for User Input
        const userAnswer = prompt(`Question ${i + 1}/${totalQuestions}: \n${currentQ.question}`);

        // Handle case where user presses Cancel or inputs nothing
        if (userAnswer === null || userAnswer.trim() === "") {
            alert("Skipped. Moving to the next question.");
            continue;
        }

        // 6. Normalize the Input: Convert to lowercase and remove spaces
        const normalizedAnswer = userAnswer.toLowerCase().trim();
        const normalizedCorrectAnswer = currentQ.answer.toLowerCase().trim();

        // 7. Check the Answer
        if (normalizedAnswer === normalizedCorrectAnswer) {
            score++;
            // 8. Provide Immediate Feedback (Correct)
            alert("✅ Correct! Your score is now: " + score);
        } else {
            // 8. Provide Immediate Feedback (Incorrect)
            alert(`❌ Incorrect. The correct answer was: "${normalizedCorrectAnswer}".`);
        }
    }

    // 9. Display the Final Score
    alert(`Quiz finished! You scored ${score} out of ${totalQuestions}.`);
    
    // Optional Score-based feedback
    if (score === totalQuestions) {
        console.log("🌟 Perfect Score! Excellent work!");
    } else if (score >= totalQuestions / 2) {
        console.log("👍 Good job! Keep practicing to get an even better score.");
    } else {
        console.log("🤔 You might need to review some concepts. Don't give up!");
    }
}

// 10. Run the Quiz
runQuiz();
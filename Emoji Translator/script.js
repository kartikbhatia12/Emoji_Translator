const emojiMap = {
    happy: "😀",
    sad: "😔",
    laughing: "😂",
    wink: "😉",
    tasty: "😋",
    cool: "😎",
    lovely: "😍",
    kiss: "😘",
    hmm: "🙂",
    excited: "🤩",
    thinking: "🤔",
    salute: "🫡",
    curious: "🤨",
    sleepy: "😪",
    yawning: "🥱",
    funny: "😝",
    crying: "😭",
    scared: "😟",
    shocked: "😱",
    crazy: "🤪",
    angry: "😡",
    ill: "🤒",
    quiet: "🤫",
    celebration: "🥳"
};

const messages = {
    happy: "Keep smiling — your joy is contagious! 🌞",
    sad: "It’s okay to feel down sometimes — brighter days are ahead 🌈",
    laughing: "Laughter is the best medicine 😂",
    wink: "A little wink can make anyone’s day 😉",
    tasty: "Yum! Something delicious makes life sweeter 😋",
    cool: "Stay chill and confident — you’ve got this 😎",
    lovely: "Love is in the air — keep spreading it ❤️",
    kiss: "Sending love and good vibes your way 😘",
    hmm: "Stay calm and keep thinking positive 🙂",
    excited: "That energy is contagious — keep shining 🤩",
    thinking: "Deep thoughts bring great ideas 🤔",
    salute: "Respect and honor — you’re doing amazing 🫡",
    curious: "Curiosity leads to discovery — keep exploring 🤨",
    sleepy: "You deserve some rest — sweet dreams 😪",
    yawning: "A yawn means it’s recharge time 🥱",
    funny: "Playful mood on — stay fun and silly 😝",
    crying: "Tears help heal — it’s okay to let them flow 😭",
    scared: "Courage doesn’t mean no fear — you’re stronger than you think 💪",
    shocked: "Whoa! That was unexpected 😱",
    crazy: "Embrace your wild side — life’s too short to be serious 🤪",
    angry: "Take a deep breath — peace starts within 😌",
    ill: "Rest up — health comes first 🤒",
    quiet: "Sometimes silence says it all 🤫",
    celebration: "Cheers! Let’s celebrate your wins 🥳"
};

const moodColors = {
    // Positive/Good Moods
    happy: 'linear-gradient(120deg, #fef3c7, #fde68a)',
    laughing: 'linear-gradient(120deg, #fce7f3, #fbcfe8)', 
    wink: 'linear-gradient(120deg, #e0f2fe, #bae6fd)',
    tasty: 'linear-gradient(120deg, #fed7aa, #fdba74)',
    cool: 'linear-gradient(120deg, #dbeafe, #bfdbfe)', 
    lovely: 'linear-gradient(120deg, #f3e8ff, #e9d5ff)',
    kiss: 'linear-gradient(120deg, #fef2f2, #fee2e2)',
    hmm: 'linear-gradient(120deg, #d1fae5, #a7f3d0)',
    excited: 'linear-gradient(120deg, #fff7ed, #fed7aa)',
    thinking: 'linear-gradient(120deg, #ecfdf5, #d1fae5)', 
    salute: 'linear-gradient(120deg, #f0f9ff, #e0f2fe)',
    curious: 'linear-gradient(120deg, #f0fdf4, #dcfce7)',
    funny: 'linear-gradient(120deg, #fdf4ff, #fae8ff)',
    celebration: 'linear-gradient(120deg, #ffedd5, #fed7aa)',

    // Negative/Bad Moods
    sad: 'linear-gradient(120deg, #1e293b, #334155)',
    crying: 'linear-gradient(120deg, #0f172a, #1e293b)',
    scared: 'linear-gradient(120deg, #374151, #4b5563)',
    shocked: 'linear-gradient(120deg, #1f2937, #374151)',
    angry: 'linear-gradient(120deg, #7f1d1d, #991b1b)',
    ill: 'linear-gradient(120deg, #451a03, #713f12)',
    quiet: 'linear-gradient(120deg, #0c4a6e, #0369a1)',
    sleepy: 'linear-gradient(120deg, #1e1b4b, #312e81)',
    yawning: 'linear-gradient(120deg, #0f1419, #1c1917)'
};

const darkMoods = ['sad', 'crying', 'scared', 'shocked', 'angry', 'ill', 'quiet', 'sleepy', 'yawning'];

const translateBtn = document.getElementById("translateBtn");
const moodInput = document.getElementById("moodInput");
const emojiOutput = document.getElementById("emojiOutput");
const moodMessage = document.getElementById("moodMessage");
const card = document.querySelector(".card");

function translateMood() {
    const mood = moodInput.value.toLowerCase().trim();

    let emoji = "❓";
    let message = "Hmm... I don't recognize your mood 🫠";

    if (emojiMap[mood]) {
        emoji = emojiMap[mood];
        message = messages[mood];
    } else if (mood === "") {
        emoji = "🫠";
        message = "Please type your mood first!!";
    }

    // Change background based on mood
    if (moodColors[mood]) {
        document.body.style.background = moodColors[mood];
    } else {
        document.body.style.background = 'linear-gradient(120deg, #b2c1ea, #f0f8ff, #bbffb9)';
    }

    // New: Adjust card styling for dark backgrounds (glow/light effect)
    if (darkMoods.includes(mood)) {
        card.classList.add("dark-mode"); 
    } else {
        card.classList.remove("dark-mode");
    }


    emojiOutput.textContent = emoji;
    moodMessage.textContent = message;

    emojiOutput.classList.remove("bounce");
    void emojiOutput.offsetWidth;
    emojiOutput.classList.add("bounce");
}

translateBtn.addEventListener("click", translateMood);

moodInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        translateMood();
    }
});



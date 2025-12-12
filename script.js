document.addEventListener('DOMContentLoaded', () => {
    const textDisplay = document.getElementById('typing-text-display');
    const inputArea = document.getElementById('typing-input');
    const startButton = document.getElementById('start-button');
    const wpmDisplay = document.getElementById('wpm-display');
    const accuracyDisplay = document.getElementById('accuracy-display');

    // 1. Georgian Text Corpus
    // Use authentic Georgian text for realistic practice.
    const GEORGIAN_TEXTS = [
        "აი ია. ია დგას მაგიდაზე. ბაო ბაო. ეს არის ლამაზი ქართული ტექსტი.",
        "თბილისი საქართველოს დედაქალაქია. მას მტკვარი ჩამოუდის. ვეფხისტყაოსანი შოთა რუსთაველის პოემაა.",
        "ყველა ადამიანი თავისუფალია, თავისი ღირსებითა და უფლებებით თანასწორი. მათ გააჩნიათ გონება და სინდისი და ერთმანეთის მიმართ ძმობის სულისკვეთებით უნდა იქცეოდნენ.",
        "მსოფლიო მნიშვნელობის არქეოლოგიური ძეგლი, სადაც უძველესი ადამიანის თავის ქალა აღმოაჩინეს, საქართველოში მდებარეობს."
    ];

    let currentText = '';
    let startTime = null;
    let totalTyped = 0;
    let errors = 0;
    let isGameRunning = false;

    // 2. Initialization Function
    function loadNewText() {
        // Select a random text for variety
        currentText = GEORGIAN_TEXTS[Math.floor(Math.random() * GEORGIAN_TEXTS.length)];
        textDisplay.innerHTML = ''; // Clear previous text
        
        // Wrap each character in a <span> for individual styling/feedback
        currentText.split('').forEach((char, index) => {
            const charSpan = document.createElement('span');
            charSpan.textContent = char;
            charSpan.classList.add('char');
            if (index === 0) {
                charSpan.classList.add('current'); // Highlight the first character
            }
            textDisplay.appendChild(charSpan);
        });

        inputArea.value = '';
        inputArea.disabled = true;
        wpmDisplay.textContent = 'სიჩქარე (WPM): 0';
        accuracyDisplay.textContent = 'სიზუსტე (Accuracy): 100%';
        totalTyped = 0;
        errors = 0;
        startTime = null;
        isGameRunning = false;
        startButton.textContent = 'დაწყება (Start)';
    }

    // 3. Game Start/Stop
    startButton.addEventListener('click', () => {
        if (!isGameRunning) {
            isGameRunning = true;
            inputArea.disabled = false;
            inputArea.focus(); // Immediately focus the input field
            startTime = new Date().getTime(); // Start the timer
            startButton.textContent = 'გადატვირთვა (Reset)';
        } else {
            loadNewText();
        }
    });

    // 4. Input Handling and Feedback Loop
    inputArea.addEventListener('input', (e) => {
        if (!isGameRunning) {
            // If user types without clicking start, implicitly start the game
            if (startTime === null) {
                startTime = new Date().getTime();
                isGameRunning = true;
                startButton.textContent = 'გადატვირთვა (Reset)';
            } else {
                 return;
            }
        }
        
        const typedText = inputArea.value;
        const currentChars = textDisplay.querySelectorAll('.char');
        totalTyped = typedText.length;
        errors = 0;

        currentChars.forEach((charSpan, index) => {
            const targetChar = currentText[index];
            const typedChar = typedText[index];
            
            charSpan.classList.remove('correct', 'incorrect', 'current');
            
            if (typedChar === undefined) {
                // Not yet typed - this is the remaining text
                if (index === typedText.length) {
                    charSpan.classList.add('current');
                }
            } else if (typedChar === targetChar) {
                // Correct character
                charSpan.classList.add('correct');
            } else {
                // Incorrect character
                charSpan.classList.add('incorrect');
                errors++;
            }
        });

        updateMetrics();

        // Check if the text is complete
        if (typedText.length === currentText.length) {
            endGame();
        }
    });

    // 5. Metric Calculation
    function updateMetrics() {
        if (!startTime) return;

        // Calculate time elapsed in minutes
        const currentTime = new Date().getTime();
        const elapsedTime = (currentTime - startTime) / 60000; // time in minutes

        // WPM Calculation: (Correct Characters / 5) / Time in Minutes
        // Assuming WPM is based on 5 keystrokes per 'word'
        const correctCharacters = totalTyped - errors;
        const wpm = Math.round((correctCharacters / 5) / elapsedTime);
        
        // Accuracy Calculation
        const accuracy = totalTyped > 0 ? Math.round(((totalTyped - errors) / totalTyped) * 100) : 100;

        wpmDisplay.textContent = `სიჩქარე (WPM): ${wpm}`;
        accuracyDisplay.textContent = `სიზუსტე (Accuracy): ${accuracy}%`;
    }

    // 6. Game End
    function endGame() {
        isGameRunning = false;
        inputArea.disabled = true;
        startButton.textContent = 'თავიდან დაწყება (Play Again)';
        alert(`გილოცავთ! ტესტი დასრულდა.\nWPM: ${wpmDisplay.textContent}\nსიზუსტე: ${accuracyDisplay.textContent}`);
    }

    // Initial load
    loadNewText();
});
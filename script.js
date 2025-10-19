const englishTexts = [
    "The quick brown fox jumps over the lazy dog while the sun sets behind the mountains creating a beautiful orange glow across the valley. Every morning brings new opportunities and challenges that we must face with courage and determination to achieve our dreams and aspirations in life.",
    "Technology has revolutionized the way we communicate and interact with each other in modern society making the world more connected than ever before. From smartphones to artificial intelligence, innovation continues to push the boundaries of what we thought was possible in every field imaginable.",
    "Education is the foundation of progress and development in any civilization throughout history enabling people to learn and grow. Learning opens doors to new possibilities and helps us understand the world around us better with each passing day bringing new discoveries.",
    "Nature provides us with breathtaking beauty and essential resources that sustain all forms of life on this planet we call home. The diverse ecosystems on our planet work together in harmony to maintain the delicate balance that has existed for millions of years.",
    "Music has the power to evoke emotions and bring people together across cultural boundaries creating connections that transcend language. Different genres and styles reflect the rich diversity of human expression and creativity throughout history inspiring generations of artists.",
    "Science seeks to understand the fundamental principles that govern our universe through observation and experimentation with careful methodology. Researchers dedicate their lives to unraveling the mysteries of existence and pushing human knowledge forward into uncharted territories of discovery.",
    "Literature allows us to explore different perspectives and experience lives beyond our own through storytelling and imagination. Authors craft narratives that challenge our thinking and expand our understanding of humanity revealing truths about the human condition.",
    "Health and wellness require a balanced approach that considers physical, mental, and emotional well-being as interconnected aspects of life. Regular exercise, proper nutrition, and adequate rest are essential components of a healthy lifestyle that promotes longevity and happiness.",
    "Travel broadens our horizons and exposes us to diverse cultures, traditions, and ways of thinking that enrich our lives. Exploring new places helps us appreciate the vast beauty and variety that exists in our world teaching us valuable lessons about ourselves.",
    "Friendship is one of life's greatest treasures, providing support, joy, and companionship through good times and bad without judgment. True friends accept us for who we are and help us become better versions of ourselves through encouragement and honest feedback.",
    "Creativity is the spark that drives innovation and allows us to express our unique perspectives on the world around us. Whether through art, music, writing, or problem-solving, creative thinking enriches our existence and helps us find solutions to complex challenges.",
    "History teaches us valuable lessons about human nature and the consequences of our collective actions over centuries of civilization. By studying the past, we can better understand the present and make wiser choices for the future avoiding mistakes of previous generations.",
    "Dreams and aspirations give us direction and motivation to pursue meaningful goals in life that bring fulfillment and satisfaction. Setting objectives and working toward them provides a sense of purpose and accomplishment that drives us forward through obstacles.",
    "Communication skills are essential for building strong relationships and achieving success in any field of endeavor or profession. The ability to express ideas clearly and listen actively helps us connect with others effectively creating mutual understanding and cooperation.",
    "Philosophy encourages us to question assumptions and think deeply about existence, morality, and truth in profound ways. Ancient thinkers and modern philosophers alike explore fundamental questions about human nature and purpose seeking wisdom and enlightenment.",
    "The ocean covers most of our planet and remains largely unexplored and mysterious to humanity despite our technological advances. Marine ecosystems support incredible biodiversity and play a crucial role in regulating global climate patterns that affect all life on Earth.",
    "Agriculture has been central to human civilization since our ancestors first began cultivating crops and domesticating animals for food. Modern farming techniques must balance productivity with sustainability to feed growing populations while protecting our environment for future generations.",
    "Architecture combines functionality with aesthetic design to create spaces where people live, work, and gather for various purposes. From ancient monuments to modern skyscrapers, buildings reflect the values and capabilities of their time showcasing human ingenuity and creativity.",
    "Sports bring people together in competition and celebration while promoting physical fitness and teamwork among participants. Athletes inspire us with their dedication, discipline, and pursuit of excellence showing what humans can achieve through hard work.",
    "Time is a precious and limited resource that we must use wisely to achieve our goals and dreams in life. How we choose to spend our hours and days determines the quality and direction of our lives making every moment count toward something meaningful."
];

const hindiTexts = [
    "भारत एक विविधताओं से भरा देश है जहां अनेक भाषाएं और संस्कृतियां एक साथ फलती-फूलती हैं और लोग मिलजुल कर रहते हैं। यहां के लोग अपनी परंपराओं और आधुनिकता के बीच संतुलन बनाकर जीवन जीते हैं और अपनी संस्कृति को संजोए रखते हैं। हर राज्य की अपनी अनूठी पहचान और विशेषता है जो इस देश को और भी खूबसूरत बनाती है।",
    "शिक्षा मानव जीवन का सबसे महत्वपूर्ण हिस्सा है जो हमें सही और गलत में अंतर करना सिखाती है और जीवन में आगे बढ़ने का मार्ग दिखाती है। ज्ञान के माध्यम से हम अपने सपनों को साकार कर सकते हैं और समाज में सकारात्मक बदलाव ला सकते हैं। हर व्यक्ति को शिक्षा का अधिकार मिलना चाहिए।",
    "प्रकृति ने हमें अनमोल उपहार दिए हैं जिनकी रक्षा करना हमारा कर्तव्य है और जिम्मेदारी है। पेड़-पौधे, नदियां और पहाड़ सब मिलकर पृथ्वी को एक सुंदर ग्रह बनाते हैं और जीवन को संभव बनाते हैं। पर्यावरण संरक्षण आज की सबसे बड़ी आवश्यकता है जिसे हमें गंभीरता से लेना चाहिए।",
    "परिवार हमारे जीवन की नींव है जो हमें प्यार और सुरक्षा प्रदान करता है हर पल में। माता-पिता और भाई-बहनों के साथ बिताए पल अनमोल होते हैं जो जीवन भर याद रहते हैं। रिश्तों की मजबूती से ही एक खुशहाल समाज का निर्माण होता है।",
    "स्वास्थ्य ही सच्ची संपत्ति है जिसके बिना जीवन में कोई सुख नहीं है और सब कुछ व्यर्थ लगता है। नियमित व्यायाम और संतुलित आहार से हम स्वस्थ रह सकते हैं और लंबी उम्र जी सकते हैं। मानसिक और शारीरिक स्वास्थ्य दोनों समान रूप से महत्वपूर्ण हैं।",
    "संगीत आत्मा की भाषा है जो भावनाओं को अभिव्यक्त करने का सबसे सुंदर माध्यम है और मन को छूती है। विभिन्न रागों और तालों से बना संगीत मन को शांति प्रदान करता है और तनाव दूर करता है। भारतीय शास्त्रीय संगीत की परंपरा हजारों साल पुरानी है।",
    "कला और साहित्य समाज के दर्पण होते हैं जो युग की सच्चाई को प्रकट करते हैं और लोगों को प्रेरित करते हैं। कवि और लेखक अपनी रचनाओं से समाज को नई दिशा देते हैं और विचारों को जन्म देते हैं। साहित्य हमें जीवन के विभिन्न पहलुओं से परिचित कराता है।",
    "मेहनत और लगन से कोई भी लक्ष्य प्राप्त किया जा सकता है चाहे वह कितना भी कठिन क्यों न हो। सफलता उन्हीं को मिलती है जो कभी हार नहीं मानते और निरंतर प्रयास करते रहते हैं। धैर्य और दृढ़ संकल्प जीवन में आगे बढ़ने के लिए आवश्यक गुण हैं।",
    "विज्ञान ने मानव जीवन को पूरी तरह से बदल दिया है और नए-नए आविष्कारों से दुनिया को सुविधाजनक बनाया है। तकनीकी विकास के साथ-साथ हमें नैतिक मूल्यों को भी बनाए रखना होगा और संतुलन बनाना होगा। भविष्य विज्ञान और मानवता के संतुलन पर निर्भर करता है।",
    "मित्रता जीवन का अमूल्य रत्न है जो हर सुख-दुख में हमारा साथ देती है और जीवन को खुशियों से भर देती है। सच्चे मित्र वही होते हैं जो मुश्किल समय में भी साथ खड़े रहते हैं और मदद करते हैं। विश्वास और सम्मान दोस्ती की बुनियाद हैं।",
    "यात्रा करना नए अनुभव प्राप्त करने और विभिन्न संस्कृतियों को समझने का बेहतरीन तरीका है। हर जगह की अपनी एक कहानी होती है जो हमें कुछ नया सिखाती है और ज्ञान देती है। घूमना फिरना मन को तरोताजा करता है और नई ऊर्जा देता है।",
    "समय सबसे कीमती संपदा है जिसे एक बार गंवाने के बाद वापस नहीं पाया जा सकता है। समय का सदुपयोग करने वाले ही जीवन में सफल होते हैं और अपने लक्ष्य हासिल करते हैं। हर पल का महत्व समझना और उसे सार्थक बनाना चाहिए।",
    "खेल केवल मनोरंजन नहीं बल्कि शारीरिक और मानसिक विकास का माध्यम भी है। टीम भावना और अनुशासन खेलों से सीखी जाती है जो जीवन में काम आती है। खिलाड़ी अपनी मेहनत और समर्पण से देश का नाम रोशन करते हैं।",
    "त्योहार हमारी संस्कृति और परंपराओं का प्रतीक हैं जो लोगों को एक साथ लाते हैं और खुशियां बांटते हैं। रंगों, खुशियों और उत्सव का मेल त्योहारों को खास बनाता है और यादगार बनाता है। हर त्योहार के पीछे एक गहरा अर्थ और संदेश छिपा होता है।",
    "इतिहास हमें अतीत की घटनाओं से सीखने का अवसर प्रदान करता है और भविष्य की दिशा दिखाता है। महान विभूतियों के जीवन से हमें प्रेरणा मिलती है और मार्गदर्शन मिलता है। अपनी जड़ों को जानना और उन पर गर्व करना महत्वपूर्ण है।",
    "कृषि भारत की अर्थव्यवस्था की रीढ़ है और किसान देश के अन्नदाता हैं जो सबको खिलाते हैं। खेती के आधुनिक तरीकों से उत्पादन बढ़ाया जा सकता है और किसानों की आय बढ़ाई जा सकती है। कृषि क्षेत्र में विकास से देश की समृद्धि बढ़ती है।",
    "प्रौद्योगिकी ने संचार के क्षेत्र में क्रांति ला दी है और दुनिया को एक गांव बना दिया है। इंटरनेट के माध्यम से हम घर बैठे दुनिया भर की जानकारी प्राप्त कर सकते हैं और संपर्क बना सकते हैं। डिजिटल युग ने शिक्षा और व्यापार को नए आयाम दिए हैं।",
    "भाषा संस्कृति की वाहक होती है और विचारों को अभिव्यक्त करने का सशक्त माध्यम है। हिंदी भारत की राजभाषा और करोड़ों लोगों की मातृभाषा है जिस पर हमें गर्व है। हर भाषा का अपना महत्व और सौंदर्य होता है।",
    "योग और ध्यान से मन को शांति और शरीर को स्वास्थ्य मिलता है और जीवन में संतुलन आता है। भारत ने योग की प्राचीन विद्या को पूरी दुनिया को दिया है जो स्वास्थ्य का खजाना है। नियमित योगाभ्यास से जीवन में सकारात्मक परिवर्तन आते हैं।",
    "सपने देखना और उन्हें पूरा करने का प्रयास करना जीवन को अर्थपूर्ण बनाता है और उद्देश्य देता है। हर व्यक्ति में कुछ न कुछ विशेष प्रतिभा होती है जिसे पहचानना जरूरी है। आत्मविश्वास और सकारात्मक सोच से सफलता अवश्य मिलती है।"
];

let config = {
    language: 'english',
    time: 60
};

let testData = {
    testText: '',
    testWords: [],
    currentIndex: 0,
    currentWordStart: 0,
    typedWords: [],
    correctCharsInWords: 0,
    totalCharsInWords: 0,
    timerInterval: null,
    timeLeft: 60,
    isRunning: false,
    hasStarted: false
};

// DOM caching for performance
let domCache = {
    textDisplay: null,
    inputArea: null,
    chars: [],
    lastScrollTop: 0,
    currentLine: 0
};

document.getElementById('languageGroup').addEventListener('click', (e) => {
    if (e.target.classList.contains('btn')) {
        document.querySelectorAll('#languageGroup .btn').forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        config.language = e.target.dataset.value;
    }
});

document.getElementById('timeGroup').addEventListener('click', (e) => {
    if (e.target.classList.contains('btn')) {
        document.querySelectorAll('#timeGroup .btn').forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        config.time = parseInt(e.target.dataset.value);
    }
});

function getRandomText() {
    const texts = config.language === 'english' ? englishTexts : hindiTexts;
    let result = '';
    const wordsPerMinute = 50;
    const targetLength = config.time * wordsPerMinute * 5;
    
    while (result.length < targetLength) {
        const randomText = texts[Math.floor(Math.random() * texts.length)];
        result += (result ? ' ' : '') + randomText;
    }
    
    return result;
}

function setupTest() {
    testData.testText = getRandomText();
    testData.testWords = testData.testText.split(' ');
    testData.timeLeft = config.time;
    testData.currentIndex = 0;
    testData.currentWordStart = 0;
    testData.isRunning = false;
    testData.hasStarted = false;
    testData.typedWords = [];
    testData.correctCharsInWords = 0;
    testData.totalCharsInWords = 0;
    
    document.querySelector('.setup-screen').classList.remove('active');
    document.querySelector('.test-screen').classList.add('active');
    
    const textDisplay = document.getElementById('textDisplay');
    const inputArea = document.getElementById('inputArea');
    
    domCache.textDisplay = textDisplay;
    domCache.inputArea = inputArea;
    domCache.currentLine = 0;
    
    if (config.language === 'hindi') {
        textDisplay.classList.add('hindi');
        inputArea.classList.add('hindi');
    } else {
        textDisplay.classList.remove('hindi');
        inputArea.classList.remove('hindi');
    }
    
    displayText();
    document.getElementById('timeLeft').textContent = config.time;
    document.getElementById('grossWpm').textContent = '0';
    document.getElementById('netWpm').textContent = '0';
    document.getElementById('accuracy').textContent = '100%';
    
    inputArea.value = '';
    inputArea.disabled = false;
    inputArea.focus();
    
    inputArea.removeEventListener('input', handleInput);
    inputArea.removeEventListener('keydown', handleKeydown);
    inputArea.addEventListener('input', handleInput);
    inputArea.addEventListener('keydown', handleKeydown);
}

function displayText() {
    const textDisplay = domCache.textDisplay;
    const html = testData.testText.split('').map((char, idx) => 
        `<span class="char ${idx === 0 ? 'next' : ''}" data-index="${idx}">${char}</span>`
    ).join('');
    textDisplay.innerHTML = html;
    
    // Cache all character elements
    domCache.chars = Array.from(textDisplay.querySelectorAll('.char'));
}

function updateCharDisplay(prevIndex, currentIndex) {
    // Remove next class from previous
    if (domCache.chars[prevIndex]) {
        domCache.chars[prevIndex].classList.remove('next');
    }
    
    // Add next class to current
    if (domCache.chars[currentIndex]) {
        domCache.chars[currentIndex].classList.add('next');
    }
}

function handleKeydown(e) {
    if (e.key === 'Backspace') {
        // Allow backspace within current word only, can't go back to previous word after space
        const lastSpaceInTyped = domCache.inputArea.value.lastIndexOf(' ');
        const minBackspaceIndex = lastSpaceInTyped + 1;
        
        if (testData.currentIndex <= minBackspaceIndex) {
            e.preventDefault();
            return;
        }
        
        if (testData.currentIndex > 0) {
            e.preventDefault();
            testData.currentIndex--;
            
            const prevChar = domCache.chars[testData.currentIndex];
            if (prevChar) {
                prevChar.classList.remove('correct', 'incorrect');
            }
            
            updateCharDisplay(testData.currentIndex + 1, testData.currentIndex);
            
            domCache.inputArea.value = domCache.inputArea.value.slice(0, -1);
            
            updateStats();
        }
    }
}

function handleInput(e) {
    const inputValue = e.target.value;
    
    if (!testData.hasStarted && inputValue.length > 0) {
        testData.hasStarted = true;
        testData.isRunning = true;
        testData.timerInterval = setInterval(updateTimer, 1000);
    }
    
    if (!testData.isRunning) return;
    
    if (inputValue.length > testData.currentIndex) {
        const currentChar = inputValue[testData.currentIndex];
        const expectedChar = testData.testText[testData.currentIndex];
        
        const charElement = domCache.chars[testData.currentIndex];
        
        if (currentChar === expectedChar) {
            charElement.classList.add('correct');
            charElement.classList.remove('incorrect');
        } else {
            charElement.classList.add('incorrect');
            charElement.classList.remove('correct');
        }
        
        // Handle space - lock the word
        if (currentChar === ' ') {
            const expectedWord = testData.testText.substring(testData.currentWordStart, testData.currentIndex);
            const typedWord = inputValue.substring(testData.currentWordStart, testData.currentIndex);
            
            const isCorrect = expectedWord === typedWord;
            testData.typedWords.push({
                expected: expectedWord,
                typed: typedWord,
                correct: isCorrect
            });
            
            if (isCorrect) {
                testData.correctCharsInWords += expectedWord.length;
            }
            testData.totalCharsInWords += expectedWord.length;
            
            testData.currentWordStart = testData.currentIndex + 1;
        }
        
        testData.currentIndex++;
        updateCharDisplay(testData.currentIndex - 1, testData.currentIndex);
        
        // Smart scrolling - only scroll when moving to a new line
        const currentElement = domCache.chars[testData.currentIndex];
        if (currentElement) {
            const currentTop = currentElement.offsetTop;
            
            // Check if we moved to a new line (offsetTop changed significantly)
            if (domCache.currentLine === 0) {
                domCache.currentLine = currentTop;
            }
            
            // If line changed (moved to next line)
            if (Math.abs(currentTop - domCache.currentLine) > 10) {
                domCache.currentLine = currentTop;
                
                const textDisplay = domCache.textDisplay;
                const currentCharRect = currentElement.getBoundingClientRect();
                const containerRect = textDisplay.getBoundingClientRect();
                
                // Only scroll if the new line is going out of view
                if (currentCharRect.bottom > containerRect.bottom - 100) {
                    textDisplay.scrollTop += currentCharRect.height + 20;
                }
            }
        }
        
        // Update stats every 5 characters for better responsiveness
        if (testData.currentIndex % 5 === 0) {
            updateStats();
        }
        
        if (testData.currentIndex >= testData.testText.length) {
            endTest();
        }
    }
}

function updateTimer() {
    testData.timeLeft--;
    document.getElementById('timeLeft').textContent = testData.timeLeft;
    
    if (testData.timeLeft <= 0) {
        endTest();
    }
}

function updateStats() {
    const timeElapsed = (config.time - testData.timeLeft) / 60;
    if (timeElapsed === 0) return;
    
    // Gross WPM: total characters typed / 5 / time
    const grossChars = testData.currentIndex;
    const grossWpm = Math.round((grossChars / 5) / timeElapsed);
    
    // Net WPM: correct characters only / 5 / time
    const netChars = testData.correctCharsInWords;
    const netWpm = Math.round((netChars / 5) / timeElapsed);
    
    // Accuracy: correct characters / total characters in completed words
    const accuracy = testData.totalCharsInWords > 0 
        ? Math.round((testData.correctCharsInWords / testData.totalCharsInWords) * 100) 
        : 100;
    
    document.getElementById('grossWpm').textContent = grossWpm;
    document.getElementById('netWpm').textContent = Math.max(0, netWpm);
    document.getElementById('accuracy').textContent = accuracy + '%';
}

const submitButton = document.getElementById("submitButton");
submitButton.addEventListener("click", endTest);

function endTest() {
    if (!testData.isRunning && !testData.hasStarted) return;
    
    // Handle last incomplete word
    if (testData.currentIndex > testData.currentWordStart) {
        const expectedWord = testData.testText.substring(testData.currentWordStart, testData.currentIndex);
        const inputArea = document.getElementById('inputArea');
        const typedWord = inputArea.value.substring(testData.currentWordStart);
        
        const isCorrect = expectedWord === typedWord;
        testData.typedWords.push({
            expected: expectedWord,
            typed: typedWord,
            correct: isCorrect
        });
        
        if (isCorrect) {
            testData.correctCharsInWords += expectedWord.length;
        }
        testData.totalCharsInWords += expectedWord.length;
    }
    
    testData.isRunning = false;
    clearInterval(testData.timerInterval);
    
    const inputArea = document.getElementById('inputArea');
    inputArea.removeEventListener('input', handleInput);
    inputArea.removeEventListener('keydown', handleKeydown);
    inputArea.disabled = true;
    
    const timeElapsed = (config.time - testData.timeLeft) / 60;
    
    // Final calculations
    const totalWords = testData.typedWords.length;
    const correctWords = testData.typedWords.filter(w => w.correct).length;
    
    // Gross WPM: All typed characters / 5 / time
    const grossChars = testData.currentIndex;
    const grossWpm = timeElapsed > 0 ? Math.round((grossChars / 5) / timeElapsed) : 0;
    
    // Net WPM: Only correct characters (from correct words) / 5 / time
    const netChars = testData.correctCharsInWords;
    const netWpm = timeElapsed > 0 ? Math.round((netChars / 5) / timeElapsed) : 0;
    
    // Accuracy: Correct words / Total words
    const accuracy = totalWords > 0 ? Math.round((correctWords / totalWords) * 100) : 100;
    
    // Time taken
    const timeTakenSeconds = config.time - testData.timeLeft;
    const minutes = Math.floor(timeTakenSeconds / 60);
    const seconds = timeTakenSeconds % 60;
    const timeTakenStr = minutes > 0 ? `${minutes}m ${seconds}s` : `${seconds}s`;
    
    document.getElementById('finalGrossWPM').textContent = grossWpm;
    document.getElementById('finalNetWPM').textContent = Math.max(0, netWpm);
    document.getElementById('finalAccuracy').textContent = accuracy + '%';
    document.getElementById('totalWords').textContent = totalWords;
    document.getElementById('correctWords').textContent = correctWords;
    document.getElementById('totalChars').textContent = testData.totalCharsInWords;
    document.getElementById('correctChars').textContent = testData.correctCharsInWords;
    document.getElementById('timeTaken').textContent = timeTakenStr;
    
    document.querySelector('.test-screen').classList.remove('active');
    document.querySelector('.result-screen').classList.add('active');
}

function resetTest() {
    document.querySelector('.result-screen').classList.remove('active');
    setupTest();
    document.querySelector('.test-screen').classList.add('active');
}

function goHome() {
    document.querySelector('.result-screen').classList.remove('active');
    document.querySelector('.setup-screen').classList.add('active');
}
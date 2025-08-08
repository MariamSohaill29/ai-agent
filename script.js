const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
recognition.lang = 'en-US';
const btn = document.querySelector("#btn");

function speak(text) {
    const abc = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(abc);
}

function handleCommands(command) {
    if (command.includes("open youtube")) {
        window.open("https://www.youtube.com", "_blank");
        speak("Opening YouTube");
    } else if (command.includes("open facebook")) {
        window.open("https://www.facebook.com", "_blank");
        speak("Opening Facebook");
    } else if (command.includes("open instagram")) {
        window.open("https://www.instagram.com", "_blank");
        speak("Opening Instagram");
    } else if (command.includes("open whatsapp")) {
        window.open("https://www.whatsapp.com", "_blank");
        speak("Opening WhatsApp");
    } else if (command.includes("open google")) {
        window.open("https://www.google.com", "_blank");
        speak("Opening Google");
    } else if (command.includes("what time") || command.includes("current time")) {
        const now = new Date();
        const time = now.toLocaleTimeString();
        speak(`The current time is ${time}`);
    } else if (command.includes("what date") || command.includes("today's date")) {
        const now = new Date();
        const date = now.toLocaleDateString();
        speak(`Today's date is ${date}`);
    } else if (command.includes("hello") || command.includes("hi")) {
        speak("Hello! How can I assist you?");
    } else if (command.includes("reload page") || command.includes("refresh page")) {
        speak("Reloading the page");
        location.reload();
    } else if (command.includes("close tab") || command.includes("close window")) {
        speak("Closing the tab");
        window.close();
    } else if (command.includes("weather in")) {
        const city = command.split("weather in")[1].trim();
        if (city) {
            speak(`Searching weather in ${city} on Google`);
            window.open(`https://www.google.com/search?q=weather+in+${encodeURIComponent(city)}`, "_blank");
        } else {
            speak("Please specify a city for the weather.");
        }
    } else if (command.includes("wikipedia")) {
        const topic = command.replace("wikipedia", "").trim();
        if (topic) {
            speak(`Searching ${topic} on Wikipedia`);
            window.open(`https://en.wikipedia.org/wiki/${encodeURIComponent(topic)}`, "_blank");
        } else {
            speak("Please specify a topic for Wikipedia.");
        }
    } else if (command.match(/calculate|what is|plus|minus|times|divided by/)) {
        try {
            // Replace words with symbols for simple math
            let expr = command
                .replace("calculate", "")
                .replace("what is", "")
                .replace(/plus/g, "+")
                .replace(/minus/g, "-")
                .replace(/times|multiplied by/g, "*")
                .replace(/divided by/g, "/")
                .replace(/[^\d\+\-\*\/\.\(\) ]/g, "")
                .trim();
            if (expr) {
                // eslint-disable-next-line no-eval
                let result = eval(expr);
                speak(`The answer is ${result}`);
            } else {
                speak("Sorry, I couldn't understand the calculation.");
            }
        } catch {
            speak("Sorry, I couldn't calculate that.");
        }
    } else {
        speak("I didn't understand. Searching on Google.");
        window.open(`https://www.google.com/search?q=${encodeURIComponent(command)}`, "_blank");
    }
}

btn.addEventListener("click", () => {
    speak("Hello, how can I help you?");
    btn.disabled = true;
    setTimeout(() => {
        btn.innerHTML = "Listening...";
        btn.style.backgroundColor = "red";
        recognition.start();
    }, 2000);
});

recognition.onresult = (event) => {
    const command = event.results[0][0].transcript.toLowerCase().trim();
    handleCommands(command);
    console.log(command);
};

recognition.onend = () => {
    btn.innerHTML = "Start Listening";
    btn.style.backgroundColor = "#4CAF50";
    btn.disabled = false;
    speak("Listening ended");
};

recognition.onerror = (event) => {
    btn.innerHTML = "Start Listening";
    btn.style.backgroundColor = "#4CAF50";
    btn.disabled = false;
    speak("Sorry, I didn't catch that.");
};

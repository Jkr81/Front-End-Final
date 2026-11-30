const $ = id => document.getElementById(id);



const clueNames = {

    calendar: "The calendar",

    key: "The key",

    call: "The call",

    photo: "The lunch photo",

    hoodie: "The black hoodie"

};


const scenes = {

    morning: {

        location: "INT. APARTMENT/DORM - MORNING",

        heading: "BENJI'S BIRTHDAY",

        image: "calendar",

        speaker: "STERLING",

        line: "Yo Benji, happy birthday. What you got planned today? Sterling looks over your packed calendar and asks when you will be back.",

        choices: [

            [
                "Pay attention to Sterling's interest in the calendar",
                "key",
                "calendar"
            ],

            [
                "Focus on studying and leave",
                "key"
            ]

        ]

    },


    key: {

        location: "INT. APARTMENT/DORM - MORNING",

        heading: "TIME TO LEAVE",

        image: "key",

        speaker: "ACTION",

        line: "Your bathroom alarm goes off. Sterling sends a text while you get ready to leave. Your key is still on the desk.",

        choices: [

            [
                "Check the desk and take your key",
                "study",
                "key"
            ],

            [
                "Leave in a hurry",
                "study"
            ]

        ]

    },


    study: {

        location: "INT. STUDY ROOM - NIGHT",

        heading: "UNKNOWN CALLER",

        image: "phone",

        speaker: "ACTION",

        line: "It is 8:15. You finish studying early and text Sterling. Your phone rings. UNKNOWN CALLER.",

        choices: [

            [
                "Answer the call",
                "call",
                "call"
            ],

            [
                "Ignore the call",
                "ignored"
            ]

        ]

    },


    ignored: {

        location: "INT. STUDY ROOM - NIGHT",

        heading: "MISSED CALL",

        image: "phone",

        speaker: "ACTION",

        line: "The phone rings again. You can return the call or contact your roommate instead.",

        choices: [

            [
                "Answer the second call",
                "call",
                "call"
            ],

            [
                "Contact Sterling directly",
                "hall"
            ]

        ]

    },


    call: {

        location: "INT. STUDY ROOM - NIGHT",

        heading: "CALL CONNECTED",

        image: "lunch",

        speaker: "UNKNOWN CALLER",

        line: "Just your biggest fan. I wanted to call and wish you a happy birthday. How do I know where you went for lunch today? A photo appears on your computer.",

        choices: [

            [
                "Inspect the lunch photo",
                "video",
                "photo"
            ],

            [
                "Hang up and contact Sterling",
                "hall"
            ]

        ]

    },


    video: {

        location: "INT. STUDY ROOM - NIGHT",

        heading: "VIDEO CALL",

        image: "hoodie",

        speaker: "UNKNOWN CALLER",

        line: "Benji, do you want to play a game? How about hide and seek? A figure in a black hoodie appears on screen.",

        choices: [

            [
                "Look closely at the hoodie",
                "hall",
                "hoodie"
            ],

            [
                "Close the video and leave",
                "hall"
            ]

        ]

    },


    hall: {

        location: "INT. APARTMENT/DORM HALLWAY - NIGHT",

        heading: "THE OPEN DOOR",

        image: "hallway",

        speaker: "ACTION",

        line: "Sterling says he is out getting food. Suddenly, the apartment door opens from inside. The lights are off.",

        choices: [

            [
                "Enter the apartment",
                "party"
            ],

            [
                "Ask Sterling to explain what is happening",
                "reveal"
            ],

            [
                "Stay outside and call a trusted friend",
                "safe"
            ]

        ]

    }

};


const endings = {

    party: [

        "SURPRISE!!",

        "Sterling and your friends reveal the birthday party. You discover the prank when you see Sterling's hoodie."

    ],


    reveal: [

        "THE PRANK EXPOSED",

        "Sterling admits the birthday surprise before you enter. You have spoiled the surprise, but solved the mystery."

    ],


    safe: [

        "THE SAFE CHOICE",

        "You stay outside and contact a trusted friend. Sterling eventually explains the surprise, and you decide when to return."

    ]

};



let decisions = [];

let clues = new Set();

let saved = [];



try {

    saved = JSON.parse(
        localStorage.getItem("unknownCallerV1") || "[]"
    );

    if (!Array.isArray(saved)) {

        saved = [];

    }

} catch {}



function picture(el, name) {

    el.replaceChildren(

        document.createTextNode(
            name.replaceAll("_", " ").toUpperCase()
        )

    );

    const img = new Image();

    img.alt = name + " scene";

    el.append(img);

    img.onerror = () => img.remove();

    img.src = "images/" + name + ".jpg";

}


picture(
    document.querySelector(".hero .visual"),
    "bedroom"
);


function show(id) {

    const s = scenes[id];

    $("location").textContent = s.location;

    $("heading").textContent = s.heading;

    $("speaker").textContent = s.speaker;

    $("line").textContent = s.line;

    $("progress").textContent =
        "DECISION " + (decisions.length + 1);

    picture(
        $("sceneImage"),
        s.image
    );

    $("choices").replaceChildren();


    s.choices.forEach(([label, target, clue]) => {

        const b = document.createElement("button");

        b.textContent = label;


        b.onclick = () => {

            decisions.push(label);

            if (clue) {

                clues.add(clue);

            }

            updateClues();


            if (endings[target]) {

                finish(target);

            } else {

                show(target);

            }

        };


        $("choices").append(b);

    });

}


function updateClues() {

    $("count").textContent =
        clues.size + " / 5";

    $("clues").replaceChildren();


    Object.entries(clueNames).forEach(([id, name]) => {

        const e = document.createElement("span");

        e.className = "clue";

        e.textContent = clues.has(id)
            ? name
            : "Undiscovered";

        $("clues").append(e);

    });

}


function start() {

    decisions = [];

    clues = new Set();

    $("results").hidden = true;

    $("story").hidden = false;

    updateClues();

    show("morning");

    $("story").scrollIntoView();

}


function finish(id) {

    saved.push({

        ending: id,

        decisions: [...decisions],

        clues: [...clues],

        date: new Date().toISOString()

    });


    try {

        localStorage.setItem(
            "unknownCallerV1",
            JSON.stringify(saved)
        );

    } catch {}



    $("ending").textContent = endings[id][0];

    picture(

        $("endingImage"),

        id === "party"
            ? "party"
            : id === "reveal"
                ? "hoodie"
                : "hallway"

    );

    $("summary").textContent = endings[id][1];



    $("decisionCount").textContent =
        decisions.length;

    $("clueCount").textContent =
        clues.size + " / 5";

    $("runs").textContent =
        saved.length;



    $("history").replaceChildren();

    decisions.forEach(d => {

        const li = document.createElement("li");

        li.textContent = d;

        $("history").append(li);

    });


    renderChart();

    $("choices").replaceChildren();

    $("results").hidden = false;

    $("results").scrollIntoView();

}



function renderChart() {

    $("chart").replaceChildren();


    Object.entries(endings).forEach(([id, [label]]) => {

        const n = saved.filter(
            r => r.ending === id
        ).length;


        const pct = saved.length
            ? Math.round(n / saved.length * 100)
            : 0;


        const row = document.createElement("div");

        row.textContent =
            label + " — " + n + " (" + pct + "%)";


        const bar = document.createElement("div");

        bar.className = "bar";

        bar.style.width = pct + "%";

        row.append(bar);

        $("chart").append(row);

    });


    $("runs").textContent = saved.length;

}


$("start").onclick = start;

$("restart").onclick = start;


$("clear").onclick = () => {

    saved = [];

    try {

        localStorage.removeItem("unknownCallerV1");

    } catch {}

    renderChart();

};
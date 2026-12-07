
const $ = id => document.getElementById(id);

const chapters = [
    "THE BIRTHDAY MORNING",
    "THE STUDY ROOM",
    "THE UNKNOWN CALLER",
    "THE INVESTIGATION",
    "THE RETURN HOME"
];

const colors = ["#ef6666", "#72c99a", "#83a9db"];

const endingColors = [
    "#d4a44c",
    "#dc2626",
    "#7399bd",
    "#a879b5",
    "#72c99a",
    "#888888"
];

const evidenceData = {
    calendar: {
        name: "The Calendar",
        image: "calendar",
        discovery: "Sterling was unusually interested in Benji's schedule.",
        meaning: "He may have been planning something around Benji's return home."
    },
    text: {
        name: "The Suspicious Text",
        image: "phone",
        discovery: "Sterling sent a message about Benji's departure.",
        meaning: "Someone else may have been coordinating with Sterling."
    },
    call: {
        name: "The Caller's Knowledge",
        image: "phone",
        discovery: "The caller knows personal information about Benji.",
        meaning: "The caller may be someone Benji already knows."
    },
    photo: {
        name: "The Lunch Photo",
        image: "lunch",
        discovery: "The caller has a photograph of Benji eating lunch.",
        meaning: "Someone familiar with Benji's routine may have taken the photo."
    },
    noise: {
        name: "The Background Noise",
        image: "study",
        discovery: "A familiar sound can be heard in the caller's background.",
        meaning: "The caller may be somewhere Benji recognizes."
    },
    hoodie: {
        name: "The Black Hoodie",
        image: "hoodie",
        discovery: "The figure on the video call wears a familiar hoodie.",
        meaning: "The clothing suggests a possible connection to Sterling."
    },
    party: {
        name: "The Decorations",
        image: "party",
        discovery: "Birthday decorations are visible inside the apartment.",
        meaning: "The mysterious events may be part of a planned birthday surprise."
    }
};

const endings = {
    party: {
        title: "SURPRISE!!",
        summary: "The lights turn on. Sterling and your friends jump out and reveal the birthday party. Benji realizes the unknown caller was part of an elaborate prank.",
        image: "party",
        type: "Trust"
    },
    reveal: {
        title: "THE PRANK EXPOSED",
        summary: "Benji connects the evidence and confronts Sterling. Sterling admits the prank before the surprise can happen. The mystery is solved.",
        image: "investigation",
        type: "Investigation"
    },
    safe: {
        title: "THE SAFE CHOICE",
        summary: "Benji waits somewhere safe and contacts someone he trusts. Sterling eventually explains the birthday surprise. Benji returns only when he feels comfortable.",
        image: "hallway",
        type: "Safety"
    },
    ruined: {
        title: "BIRTHDAY RUINED",
        summary: "Sterling admits that everything was a prank, but Benji is too upset to celebrate. He decides to spend the rest of his birthday alone.",
        image: "rooftop",
        type: "Conflict"
    },
    second: {
        title: "THE SECOND CALLER",
        summary: "The birthday surprise is revealed. Everyone begins laughing. Suddenly, Benji's phone rings again. UNKNOWN CALLER. Sterling looks confused. This time, nobody knows who is calling.",
        image: "secondcall",
        type: "Secret"
    },
    mystery: {
        title: "THE UNANSWERED MYSTERY",
        summary: "Benji avoids the calls and leaves without confronting Sterling. He never discovers who was behind the strange events that night.",
        image: "street",
        type: "Unknown"
    }
};

function choice(
    label,
    target,
    risk,
    trust,
    clue,
    item,
    cost,
    reward,
    feedback,
    condition = null
) {
    return {
        label,
        target,
        risk,
        trust,
        clue,
        item,
        cost,
        reward,
        feedback,
        condition
    };
}

function investigate(label, target, clue, feedback, condition = null) {
    return choice(
        label,
        target,
        12,
        -8,
        clue,
        null,
        "Increased exposure",
        "Potential evidence",
        feedback,
        condition
    );
}

function trustChoice(label, target, feedback) {
    return choice(
        label,
        target,
        4,
        12,
        null,
        null,
        "May overlook a clue",
        "Build trust",
        feedback
    );
}

function cautious(label, target, feedback) {
    return choice(
        label,
        target,
        -12,
        -3,
        null,
        null,
        "May miss information",
        "Reduce exposure",
        feedback
    );
}

function confront(label, target, feedback, condition = null) {
    return choice(
        label,
        target,
        15,
        -15,
        null,
        null,
        "Possible confrontation",
        "Challenge a suspicion",
        feedback,
        condition
    );
}

const has = id => clues.has(id);

const hasKey = () => inventory.has("key");

const enoughEvidence = () => {
    const connections = [
        "calendar",
        "text",
        "noise",
        "hoodie",
        "party"
    ].filter(id => clues.has(id)).length;

    return clues.size >= 4 && connections >= 2;
};

const scenes = {
    wake: {
        chapter: 0,
        title: "HAPPY BIRTHDAY",
        image: "alarm",
        speaker: "ACTION",
        lines: [
            "Your alarm goes off. Today is your birthday, but your schedule is packed.",
            "You wake up to several birthday messages. Sterling is already awake.",
            "Your phone alarm interrupts the quiet morning. Another busy day begins."
        ],
        choices: [
            trustChoice(
                "Talk to Sterling before leaving",
                "calendar",
                "Sterling wishes you a happy birthday."
            ),
            cautious(
                "Check your schedule first",
                "schedule",
                "You focus on the day ahead."
            )
        ]
    },

    schedule: {
        chapter: 0,
        title: "A PACKED DAY",
        image: "calendar",
        speaker: "ACTION",
        lines: [
            "You have studying planned until late tonight. Sterling asks about your schedule."
        ],
        choices: [
            investigate(
                "Ask why Sterling wants to know",
                "calendar",
                "calendar",
                "His interest in your schedule seems unusual."
            ),
            trustChoice(
                "Tell him when you expect to return",
                "calendar",
                "Sterling makes a mental note."
            )
        ]
    },

    calendar: {
        chapter: 0,
        title: "THE CALENDAR",
        image: "calendar",
        speaker: "STERLING",
        lines: [
            "What time are you getting back tonight?",
            "Are you going to be studying all day?",
            "You aren't planning on coming home early, right?"
        ],
        choices: [
            investigate(
                "Question his interest in your plans",
                "sterlingText",
                "calendar",
                "Sterling avoids explaining why your return time matters."
            ),
            trustChoice(
                "Tell him your plans and continue",
                "sterlingText",
                "You assume he is simply making conversation."
            )
        ]
    },

    sterlingText: {
        chapter: 0,
        title: "A QUICK MESSAGE",
        image: "phone",
        speaker: "ACTION",
        lines: [
            "Sterling sends a message and quickly puts his phone away.",
            "You notice Sterling typing a message about someone leaving.",
            "Sterling receives a notification and turns his screen away."
        ],
        choices: [
            investigate(
                "Ask Sterling who he is messaging",
                "key",
                "text",
                "He mentions that he is coordinating plans with friends."
            ),
            trustChoice(
                "Respect his privacy",
                "key",
                "You leave him to his conversation."
            )
        ]
    },

    key: {
        chapter: 0,
        title: "TIME TO LEAVE",
        image: "key",
        speaker: "ACTION",
        lines: [
            "Your apartment key is sitting beside your computer.",
            "Sterling says he will probably be home when you return.",
            "You are running late. Your key is still on the desk."
        ],
        choices: [
            choice(
                "Take your apartment key",
                "lunch",
                0,
                0,
                null,
                "key",
                "A small delay",
                "Unlock the apartment later",
                "The key has been added to your inventory."
            ),
            trustChoice(
                "Leave the key and rely on Sterling",
                "lunch",
                "You will need someone to let you in later."
            )
        ]
    },

    lunch: {
        chapter: 1,
        title: "LUNCH BREAK",
        image: "lunch",
        speaker: "ACTION",
        lines: [
            "You stop for lunch before heading to the study room. A familiar group sits nearby.",
            "While eating lunch, you notice someone looking in your direction.",
            "You receive a birthday message while finishing lunch."
        ],
        choices: [
            cautious(
                "Finish eating and leave",
                "study",
                "You continue with your day."
            ),
            trustChoice(
                "Stay a little longer",
                "lunchExtra",
                "You take a break before studying."
            )
        ]
    },

    lunchExtra: {
        chapter: 1,
        title: "FAMILIAR FACES",
        image: "lunch",
        speaker: "ACTION",
        lines: [
            "You notice some people from your residence hall nearby."
        ],
        choices: [
            trustChoice(
                "Say hello before leaving",
                "study",
                "You exchange a quick greeting."
            ),
            cautious(
                "Head to the study room",
                "study",
                "You decide to focus on your work."
            )
        ]
    },

    study: {
        chapter: 1,
        title: "8:15 PM",
        image: "study",
        speaker: "ACTION",
        lines: [
            "You finish studying earlier than expected.",
            "Your assignment is finally complete. You can go home early.",
            "The study room is getting quiet. You decide to pack up."
        ],
        choices: [
            trustChoice(
                "Text Sterling that you are coming home",
                "reply",
                "Sterling receives your updated plans."
            ),
            cautious(
                "Pack up without telling anyone",
                "phone",
                "Nobody knows your exact departure time."
            )
        ]
    },

    reply: {
        chapter: 1,
        title: "STERLING'S REPLY",
        image: "phone",
        speaker: "STERLING",
        lines: [
            "Wait, you're coming home already?",
            "I thought you were studying until later.",
            "Can you stay there a little longer?"
        ],
        choices: [
            investigate(
                "Ask why he wants you to stay",
                "phone",
                "text",
                "Sterling gives an unclear explanation."
            ),
            trustChoice(
                "Tell him you will see him soon",
                "phone",
                "You assume he is busy."
            )
        ]
    },

    phone: {
        chapter: 2,
        title: "INCOMING CALL",
        image: "phone",
        speaker: "ACTION",
        lines: [
            "Your phone begins ringing. UNKNOWN CALLER.",
            "An unknown number calls just as you prepare to leave.",
            "Your phone vibrates repeatedly. You do not recognize the caller."
        ],
        choices: [
            choice(
                "Answer the call",
                "greeting",
                12,
                0,
                null,
                null,
                "Speak to an unknown person",
                "Learn the caller's intentions",
                "You answer. The caller begins breathing heavily."
            ),
            cautious(
                "Ignore the call",
                "missed",
                "The call ends without a response."
            )
        ]
    },

    greeting: {
        chapter: 2,
        title: "HELLO BENJI",
        image: "phone",
        speaker: "UNKNOWN CALLER",
        lines: [
            "Hello Benji. Just your biggest fan. Happy birthday.",
            "I've been waiting to speak to you, Benji.",
            "I hope you're enjoying your birthday, Benji."
        ],
        choices: [
            investigate(
                "Ask how the caller knows your name",
                "personal",
                "call",
                "The caller knows details about your birthday."
            ),
            confront(
                "Tell the caller to stop joking",
                "personal",
                "The caller laughs and continues."
            ),
            cautious(
                "Hang up",
                "missed",
                "You end the conversation."
            )
        ]
    },

    missed: {
        chapter: 2,
        title: "MISSED CALL",
        image: "phone",
        speaker: "ACTION",
        lines: [
            "The unknown number leaves a voicemail.",
            "A voicemail notification appears on your phone.",
            "The caller sends a short voice message after you ignore the call."
        ],
        choices: [
            choice(
                "Listen to the voicemail",
                "voicemail",
                5,
                0,
                null,
                null,
                "Hear an unsettling message",
                "Learn more about the caller",
                "You play the recording."
            ),
            trustChoice(
                "Contact Sterling instead",
                "contact",
                "You ask Sterling if he recognizes the number."
            ),
            cautious(
                "Block the number",
                "blocked",
                "You prevent further calls from that number."
            )
        ]
    },

    voicemail: {
        chapter: 2,
        title: "VOICE MESSAGE",
        image: "phone",
        speaker: "UNKNOWN CALLER",
        lines: [
            "Happy birthday, Benji. I know where you went for lunch.",
            "You didn't answer. I saw you earlier today."
        ],
        choices: [
            investigate(
                "Listen carefully to the voice",
                "recording",
                "call",
                "The caller knows your routine."
            ),
            cautious(
                "Delete the message",
                "contact",
                "You decide not to listen again."
            )
        ]
    },

    recording: {
        chapter: 2,
        title: "SOMETHING FAMILIAR",
        image: "phone",
        speaker: "ACTION",
        lines: [
            "Behind the distorted voice, you hear a familiar notification sound."
        ],
        choices: [
            investigate(
                "Replay the background audio",
                "message",
                "noise",
                "The sound reminds you of Sterling's phone."
            ),
            cautious(
                "Stop listening",
                "contact",
                "You put your phone away."
            )
        ]
    },

    personal: {
        chapter: 2,
        title: "PERSONAL DETAILS",
        image: "phone",
        speaker: "UNKNOWN CALLER",
        lines: [
            "What is your favorite scary movie?",
            "If this is a prank, how do I know where you ate lunch?",
            "You really think I don't know anything about you?"
        ],
        choices: [
            investigate(
                "Keep the caller talking",
                "background",
                "call",
                "The caller knows where you went earlier."
            ),
            cautious(
                "End the call",
                "message",
                "You hang up before the conversation escalates."
            )
        ]
    },

    background: {
        chapter: 2,
        title: "LISTEN CLOSELY",
        image: "study",
        speaker: "ACTION",
        lines: [
            "You hear a familiar sound behind the caller's distorted voice."
        ],
        choices: [
            investigate(
                "Focus on the background noise",
                "message",
                "noise",
                "The sound seems familiar from your apartment."
            ),
            confront(
                "Ask the caller where they are",
                "message",
                "The caller refuses to answer."
            )
        ]
    },

    message: {
        chapter: 3,
        title: "ANONYMOUS MESSAGE",
        image: "study",
        speaker: "ACTION",
        lines: [
            "A photograph arrives through an anonymous message.",
            "Your computer receives an unexpected image.",
            "A new message contains a photograph taken earlier today."
        ],
        choices: [
            choice(
                "Open the image",
                "photo",
                8,
                0,
                null,
                null,
                "See disturbing information",
                "Inspect the photograph",
                "The image shows you eating lunch."
            ),
            cautious(
                "Dismiss the image",
                "contact",
                "You avoid opening the attachment."
            )
        ]
    },

    photo: {
        chapter: 3,
        title: "THE LUNCH PHOTO",
        image: "lunch",
        speaker: "ACTION",
        lines: [
            "The photo was taken while you were eating lunch earlier today."
        ],
        choices: [
            investigate(
                "Examine the photograph",
                "photoDetail",
                "photo",
                "You recognize the location and the angle of the photograph."
            ),
            cautious(
                "Close the image immediately",
                "doorNoise",
                "You decide not to examine it further."
            )
        ]
    },

    photoDetail: {
        chapter: 3,
        title: "CONNECTING THE DOTS",
        image: "investigation",
        speaker: "ACTION",
        lines: [
            "The photograph appears to have been taken from a nearby table."
        ],
        choices: [
            investigate(
                "Compare the photo with Sterling's earlier behavior",
                "doorNoise",
                "photo",
                "You consider whether someone you know took the photograph."
            ),
            trustChoice(
                "Ask Sterling whether he knows anything",
                "contact",
                "You send him a message about the photograph."
            )
        ]
    },

    contact: {
        chapter: 3,
        title: "CONTACTING STERLING",
        image: "phone",
        speaker: "STERLING",
        lines: [
            "Dude, it's probably just somebody messing with you.",
            "Don't worry about it. I'm out getting food.",
            "Just come home. Everything is fine."
        ],
        choices: [
            investigate(
                "Question his vague explanation",
                "doorNoise",
                "text",
                "Sterling avoids answering your questions directly."
            ),
            trustChoice(
                "Believe his explanation",
                "doorNoise",
                "You decide to trust your roommate."
            ),
            cautious(
                "Ask a different friend for help",
                "friend",
                "You contact someone else."
            )
        ]
    },

    blocked: {
        chapter: 3,
        title: "DISCONNECTED",
        image: "phone",
        speaker: "ACTION",
        lines: [
            "Your phone becomes quiet after blocking the number."
        ],
        choices: [
            cautious(
                "Leave the study room",
                "departure",
                "You decide to avoid further contact."
            ),
            trustChoice(
                "Ask Sterling what is happening",
                "contact",
                "You reach out to your roommate."
            )
        ]
    },

    friend: {
        chapter: 3,
        title: "A SECOND OPINION",
        image: "phone",
        speaker: "FRIEND",
        lines: [
            "That sounds strange. Do you want me to meet you?"
        ],
        choices: [
            cautious(
                "Arrange to meet your friend",
                "departure",
                "You arrange for someone to be available."
            ),
            trustChoice(
                "Tell them you will check in later",
                "doorNoise",
                "You continue on your own."
            )
        ]
    },

    doorNoise: {
        chapter: 3,
        title: "THE STUDY ROOM DOOR",
        image: "study",
        speaker: "ACTION",
        lines: [
            "The door handle moves. Your computer begins ringing.",
            "A video call interrupts the silence of the study room.",
            "You hear movement outside as an unknown video call appears."
        ],
        choices: [
            choice(
                "Answer the video call",
                "video",
                15,
                0,
                null,
                null,
                "Interact with the stranger",
                "See the caller",
                "A dark figure appears on screen."
            ),
            cautious(
                "Decline and leave",
                "departure",
                "You pack your things and leave the room."
            )
        ]
    },

    video: {
        chapter: 3,
        title: "HIDE AND SEEK",
        image: "hoodie",
        speaker: "UNKNOWN CALLER",
        lines: [
            "Benji, do you want to play a game?",
            "How about hide and seek?",
            "If I were you, I would start running."
        ],
        choices: [
            investigate(
                "Study the caller's clothing",
                "hoodie",
                "hoodie",
                "The black hoodie looks familiar."
            ),
            confront(
                "Demand to know who it is",
                "videoEnd",
                "The caller laughs and refuses to answer."
            ),
            cautious(
                "Close the video call",
                "departure",
                "You end the interaction."
            )
        ]
    },

    hoodie: {
        chapter: 3,
        title: "THE BLACK HOODIE",
        image: "hoodie",
        speaker: "ACTION",
        lines: [
            "The hoodie reminds you of something Sterling was wearing."
        ],
        choices: [
            investigate(
                "Connect the hoodie to Sterling",
                "videoEnd",
                "hoodie",
                "You begin to suspect your roommate."
            ),
            cautious(
                "Leave before the caller says anything else",
                "departure",
                "You decide to investigate from somewhere safer."
            )
        ]
    },

    videoEnd: {
        chapter: 3,
        title: "CALL ENDED",
        image: "study",
        speaker: "ACTION",
        lines: [
            "The video feed disappears. The room is quiet again."
        ],
        choices: [
            cautious(
                "Pack your things and leave",
                "departure",
                "You head out of the study room."
            ),
            trustChoice(
                "Tell Sterling you are coming",
                "departure",
                "You let him know you are on your way."
            )
        ]
    },

    departure: {
        chapter: 4,
        title: "LEAVING THE STUDY ROOM",
        image: "campus",
        speaker: "ACTION",
        lines: [
            "You step into the hallway and consider where to go.",
            "The study room door closes behind you.",
            "You leave the building with the events still on your mind."
        ],
        choices: [
            trustChoice(
                "Return to the apartment",
                "hall",
                "You head home."
            ),
            cautious(
                "Go somewhere public",
                "public",
                "You move to a place where other people are nearby."
            )
        ]
    },

    public: {
        chapter: 4,
        title: "A SAFE LOCATION",
        image: "street",
        speaker: "ACTION",
        lines: [
            "You wait in a public area away from the apartment."
        ],
        choices: [
            cautious(
                "Contact a trusted friend",
                "safeWait",
                "You arrange for someone to help you."
            ),
            cautious(
                "Leave without investigating further",
                "mystery",
                "You decide that finding the caller is not worth the risk."
            ),
            trustChoice(
                "Return after calming down",
                "hall",
                "You decide to go home."
            )
        ]
    },

    safeWait: {
        chapter: 4,
        title: "WAITING FOR ANSWERS",
        image: "phone",
        speaker: "ACTION",
        lines: [
            "Your friend arrives. Sterling sends another message asking where you are."
        ],
        choices: [
            cautious(
                "Ask Sterling to explain before returning",
                "safe",
                "You refuse to return until the situation is explained."
            ),
            cautious(
                "Stop responding for the night",
                "mystery",
                "You choose not to pursue the mystery."
            )
        ]
    },

    hall: {
        chapter: 4,
        title: "BACK HOME",
        image: "hallway",
        speaker: "ACTION",
        lines: [
            "The apartment is dark. Sterling is not answering the door.",
            "You reach the apartment and hear movement inside.",
            "You arrive home. Something about the hallway feels unusual."
        ],
        choices: [
            choice(
                "Unlock the door with your key",
                "inside",
                8,
                0,
                null,
                null,
                "Enter an uncertain situation",
                "Independent access",
                "You unlock the apartment.",
                hasKey
            ),
            trustChoice(
                "Call Sterling",
                "hallCall",
                "You ask Sterling to let you inside."
            ),
            cautious(
                "Stay outside",
                "outside",
                "You keep your distance from the door."
            )
        ]
    },

    hallCall: {
        chapter: 4,
        title: "WHERE ARE YOU?",
        image: "phone",
        speaker: "STERLING",
        lines: [
            "I'm not there right now. I'm getting food with friends.",
            "I'll be back soon. Just wait a second.",
            "Why are you home already?"
        ],
        choices: [
            investigate(
                "Question his explanation",
                "openDoor",
                "text",
                "His explanation does not seem consistent."
            ),
            trustChoice(
                "Wait for him",
                "openDoor",
                "You give Sterling time to respond."
            )
        ]
    },

    openDoor: {
        chapter: 4,
        title: "THE OPEN DOOR",
        image: "hallway",
        speaker: "ACTION",
        lines: [
            "Suddenly, the apartment door opens from the inside."
        ],
        choices: [
            trustChoice(
                "Enter the apartment",
                "inside",
                "You step into the dark apartment."
            ),
            confront(
                "Present your evidence to Sterling",
                "accuse",
                "You explain why you suspect Sterling.",
                enoughEvidence
            ),
            cautious(
                "Remain in the hallway",
                "outside",
                "You decide not to enter."
            )
        ]
    },

    outside: {
        chapter: 4,
        title: "OUTSIDE THE APARTMENT",
        image: "hallway",
        speaker: "ACTION",
        lines: [
            "You remain outside while the apartment door stands open."
        ],
        choices: [
            confront(
                "Confront Sterling with your evidence",
                "accuse",
                "You challenge Sterling's story.",
                enoughEvidence
            ),
            cautious(
                "Call a trusted friend",
                "safe",
                "You decide not to enter without an explanation."
            ),
            trustChoice(
                "Give Sterling a chance to explain",
                "inside",
                "You enter the apartment."
            )
        ]
    },

    inside: {
        chapter: 4,
        title: "IN THE DARK",
        image: "window",
        speaker: "ACTION",
        lines: [
            "The apartment is dark. You notice movement near the living room.",
            "You step inside and hear someone whispering.",
            "The room is unusually quiet. Something is hidden in the darkness."
        ],
        choices: [
            investigate(
                "Look for clues before going further",
                "decorations",
                null,
                "You carefully look around the apartment."
            ),
            trustChoice(
                "Walk toward the living room",
                "surprise",
                "You continue inside."
            ),
            cautious(
                "Return to the hallway",
                "finalOutside",
                "You decide to keep your distance."
            )
        ]
    },

    decorations: {
        chapter: 4,
        title: "SOMETHING IN THE DARK",
        image: "party",
        speaker: "ACTION",
        lines: [
            "You notice balloons and birthday decorations hidden in the room."
        ],
        choices: [
            investigate(
                "Connect the decorations to the other clues",
                "accuse",
                "party",
                "The evidence suggests that Sterling planned a birthday surprise."
            ),
            trustChoice(
                "Pretend you did not notice",
                "surprise",
                "You allow the surprise to continue."
            )
        ]
    },

    finalOutside: {
        chapter: 4,
        title: "ONE LAST DECISION",
        image: "hallway",
        speaker: "ACTION",
        lines: [
            "You wait outside the apartment for an explanation."
        ],
        choices: [
            confront(
                "Explain what you discovered",
                "accuse",
                "You share your suspicions.",
                enoughEvidence
            ),
            cautious(
                "Ask a friend to meet you",
                "safe",
                "You choose to wait somewhere safe."
            )
        ]
    },

    accuse: {
        chapter: 4,
        title: "THE TRUTH",
        image: "hoodie",
        speaker: "STERLING",
        lines: [
            "Okay, okay. It was supposed to be a surprise. We didn't mean for it to go this far."
        ],
        choices: [
            trustChoice(
                "Accept his explanation",
                "reveal",
                "You solve the mystery before the surprise."
            ),
            confront(
                "Tell him the prank went too far",
                "ruined",
                "You decide not to attend the party."
            )
        ]
    },

    surprise: {
        chapter: 4,
        title: "SURPRISE!!",
        image: "party",
        speaker: "STERLING AND FRIENDS",
        lines: [
            "Surprise!! Happy birthday, Benji!"
        ],
        choices: [
            trustChoice(
                "Laugh and join the celebration",
                "party",
                "You forgive Sterling and enjoy your birthday."
            ),
            confront(
                "Tell everyone how the prank made you feel",
                "ruined",
                "You decide that you need some time alone."
            ),
            choice(
                "Check the phone vibrating in your pocket",
                "secondCall",
                10,
                -5,
                null,
                null,
                "Reopen the mystery",
                "Discover a hidden ending",
                "Your phone displays another unknown number.",
                () => has("call") && has("hoodie")
            )
        ]
    },

    secondCall: {
        chapter: 4,
        title: "ANOTHER CALL",
        image: "secondcall",
        speaker: "ACTION",
        lines: [
            "Sterling is standing directly in front of you. Your phone rings again. UNKNOWN CALLER."
        ],
        choices: [
            choice(
                "Answer the unknown caller",
                "second",
                20,
                -10,
                null,
                null,
                "Face another unknown situation",
                "Discover the secret ending",
                "Sterling looks at you, confused."
            ),
            cautious(
                "Silence the phone and enjoy the party",
                "party",
                "You decide not to let another call ruin the night."
            )
        ]
    }
};

function load(key, fallback) {
    try {
        return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
        return fallback;
    }
}

function save(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch {}
}

let saved = load("unknownCallerV3Runs", []);
let seen = load("unknownCallerV3Seen", {});

if (!Array.isArray(saved)) {
    saved = [];
}

if (!seen || typeof seen !== "object") {
    seen = {};
}

let decisions = [];
let clues = new Set();
let inventory = new Set();
let risk = 20;
let trustScore = 50;
let journey = [];
let charts = [];
let nextScene = null;
let finished = false;

const clamp = value => Math.max(0, Math.min(100, value));

function scores() {
    return [
        risk,
        Math.round(clues.size / Object.keys(evidenceData).length * 100),
        trustScore
    ];
}

function picture(el, name) {
    const img = new Image();

    img.alt = name + " scene";
    img.src = "images/" + name + ".jpg";

    el.replaceChildren(img);
}

function textElement(tag, text, className = "") {
    const el = document.createElement(tag);

    el.textContent = text;
    el.className = className;

    return el;
}

function selectLine(id, lines) {
    let used = Array.isArray(seen[id]) ? seen[id] : [];

    let available = lines.map((line, index) => index)
        .filter(index => !used.includes(index));

    if (!available.length) {
        used = [];
        available = lines.map((line, index) => index);
    }

    const index = available[
        Math.floor(Math.random() * available.length)
    ];

    seen[id] = [...used, index];

    save("unknownCallerV3Seen", seen);

    return lines[index];
}

function renderEvidence(el, final = false) {
    el.replaceChildren();

    if (clues.size === 0) {
        el.append(
            textElement(
                "p",
                final
                    ? "No evidence was collected during this playthrough."
                    : "No evidence discovered yet.",
                "emptyState"
            )
        );

        return;
    }

    Object.entries(evidenceData).forEach(([id, data]) => {
        if (!clues.has(id)) {
            return;
        }

        const card = document.createElement("article");

        card.className = "clue";

        const img = new Image();

        img.src = "images/" + data.image + ".jpg";
        img.alt = data.name;

        card.append(
            img,
            textElement("h4", data.name),
            textElement("small", "DISCOVERED"),
            textElement("p", data.discovery),
            textElement("small", "WHY IT MATTERS"),
            textElement("p", data.meaning, "clueMeaning")
        );

        el.append(card);
    });
}

function renderInventory() {
    $("inventory").replaceChildren();

    if (!hasKey()) {
        $("inventory").append(
            textElement("p", "No items collected.")
        );

        return;
    }

    const card = document.createElement("div");

    card.className = "inventoryItem";

    const img = new Image();

    img.src = "images/key.jpg";
    img.alt = "Apartment key";

    const info = document.createElement("div");

    info.append(
        textElement("strong", "Apartment Key"),
        textElement("p", "Allows Benji to unlock the apartment without relying on Sterling.")
    );

    card.append(img, info);

    $("inventory").append(card);
}

function renderMeters() {
    $("meters").replaceChildren();

    const descriptions = [
        "Exposure to uncertain situations",
        "Clues collected about the mystery",
        "Confidence in Sterling"
    ];

    ["Risk", "Evidence", "Trust"].forEach((label, index) => {
        const card = document.createElement("article");

        const value = index === 1
            ? clues.size
            : scores()[index] + "%";

        card.append(
            textElement("h3", value),
            textElement("strong", label),
            textElement("p", descriptions[index])
        );

        if (index !== 1) {
            const meter = document.createElement("div");

            meter.className = "meter";

            const fill = document.createElement("span");

            fill.style.width = scores()[index] + "%";
            fill.style.background = colors[index];

            meter.append(fill);
            card.append(meter);
        }

        $("meters").append(card);
    });

    $("count").textContent =
        clues.size === 1
            ? "1 clue discovered"
            : clues.size + " clues discovered";

    renderEvidence($("clues"));
    renderInventory();
}

function show(id) {
    const scene = scenes[id];

    if (!scene) {
        return;
    }

    nextScene = null;

    $("chapter").textContent =
        "CHAPTER " + (scene.chapter + 1) + " — " +
        chapters[scene.chapter];

    $("chapterFill").parentElement.hidden = true;

    $("location").textContent = [
        "INT. APARTMENT/DORM - MORNING",
        "CAMPUS - DAY / EVENING",
        "INT. STUDY ROOM - NIGHT",
        "INT. STUDY ROOM - NIGHT",
        "APARTMENT/DORM - NIGHT"
    ][scene.chapter];

    $("heading").textContent = scene.title;
    $("speaker").textContent = scene.speaker;
    $("line").textContent = selectLine(id, scene.lines);

    $("progress").textContent =
        "DECISION " + (decisions.length + 1);

    picture($("sceneImage"), scene.image);

    $("choices").replaceChildren();
    $("feedback").replaceChildren();
    $("feedback").hidden = true;
    $("next").hidden = true;

    const available = scene.choices.filter(
        option => !option.condition || option.condition()
    );

    available.forEach(option => {
        const button = document.createElement("button");

        const detail = document.createElement("small");

        detail.append(
            textElement("span", "Risk: " + option.cost, "risk"),
            " · ",
            textElement("span", "Reward: " + option.reward, "reward")
        );

        button.append(
            textElement("strong", option.label),
            detail
        );

        button.onclick = () => {
            if (nextScene !== null) {
                return;
            }

            const previous = scores();

            const newClue = option.clue && !clues.has(option.clue);
            const newItem = option.item && !inventory.has(option.item);

            risk = clamp(risk + option.risk);
            trustScore = clamp(trustScore + option.trust);

            if (option.clue) {
                clues.add(option.clue);
            }

            if (option.item) {
                inventory.add(option.item);
            }

            nextScene = option.target;

            decisions.push({
                scene: id,
                title: scene.title,
                chapter: scene.chapter,
                label: option.label,
                target: option.target,
                alternatives: available.map(o => ({
                    label: o.label,
                    target: o.target
                })),
                feedback: option.feedback,
                scores: scores()
            });

            journey.push(scores());

            renderMeters();

            $("feedback").append(
                textElement("strong", "CONSEQUENCE"),
                textElement("p", option.feedback)
            );

            if (newClue) {
                const clue = evidenceData[option.clue];

                $("feedback").append(
                    textElement("strong", "EVIDENCE DISCOVERED"),
                    textElement("p", clue.name),
                    textElement("p", clue.meaning)
                );
            }

            if (newItem) {
                $("feedback").append(
                    textElement("strong", "ITEM COLLECTED"),
                    textElement("p", "Apartment Key — unlocks a new option later.")
                );
            }

            const changes = scores().map((value, index) => {
                if (index === 1) return newClue ? "Evidence +1 clue" : "Evidence unchanged";
                const change = value - previous[index];

                return ["Risk", "Evidence", "Trust"][index] +
                    " " + (change >= 0 ? "+" : "") + change;
            });

            $("feedback").append(
                textElement("p", changes.join(" · "))
            );

            $("feedback").hidden = false;

            Array.from($("choices").children).forEach(b => {
                b.disabled = true;
            });

            button.classList.add("selected");

            $("next").hidden = false;

            $("next").textContent = endings[nextScene]
                ? "VIEW ENDING"
                : "CONTINUE";

                $("next").focus({ preventScroll: true });

requestAnimationFrame(() => {
    $("next").scrollIntoView({
        behavior: "smooth",
        block: "end"
    });
});
        };

        $("choices").append(button);
    });
}

function start() {
    decisions = [];
    clues = new Set();
    inventory = new Set();

    risk = 20;
    trustScore = 50;

    journey = [scores()];

    nextScene = null;
    finished = false;

    $("results").hidden = true;
    $("story").hidden = false;

    renderMeters();
    show("wake");

    requestAnimationFrame(() => {
    $("choices").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});
}

function personality() {
    if (clues.size >= 4) {
        return [
            "THE INVESTIGATOR",
            "You prioritize evidence and connecting information to uncover the truth."
        ];
    }

    if (risk >= 65) {
        return [
            "THE RISK TAKER",
            "You are willing to enter uncertain situations to discover what happens next."
        ];
    }

    if (trustScore >= 65) {
        return [
            "THE TRUSTING FRIEND",
            "You tend to give others the benefit of the doubt."
        ];
    }

    return [
        "THE SURVIVOR",
        "You tend to prioritize caution and personal safety."
    ];
}

function stat(label, value) {
    const card = document.createElement("article");

    card.append(
        textElement("h3", value),
        textElement("p", label)
    );

    return card;
}

function renderMap(id) {
    $("decisionMap").replaceChildren();

    decisions.forEach((decision, index) => {
        const step = document.createElement("div");

        step.className = "pathStep";

        step.append(
            textElement("small", "DECISION " + (index + 1)),
            textElement("h4", decision.title)
        );

        const options = document.createElement("div");

        options.className = "pathOptions";

        decision.alternatives.forEach(option => {
            const chosen = option.label === decision.label;

            const card = document.createElement("div");

            card.className = chosen
                ? "pathOption chosen"
                : "pathOption";

            const destination = chosen
                ? scenes[option.target]?.title
                    || endings[option.target]?.title
                    || ""
                : "Undiscovered outcome";

            card.append(
                textElement("strong", option.label),
                textElement(
                    "p",
                    chosen
                        ? "Your choice"
                        : "Alternative route"
                ),
                textElement("small", "Leads to: " + destination)
            );

            options.append(card);
        });

        step.append(
            options,
            textElement("p", decision.feedback)
        );

        $("decisionMap").append(step);
    });

    const end = document.createElement("div");

    end.className = "pathStep";

    end.append(
        textElement("small", "YOUR ENDING"),
        textElement("h4", endings[id].title, "red")
    );

    $("decisionMap").append(end);
}

function unlockedEndings() {
    return new Set(
        saved.map(run => run.ending)
            .filter(id => endings[id])
    );
}

function updateHome() {
    $("homeProgress").textContent = "";
    $("homeProgress").hidden = true;
}

function renderCollection(current) {
    const unlocked = unlockedEndings();

    $("endingProgress").textContent =
        unlocked.size === 1
            ? "1 ending discovered"
            : unlocked.size + " endings discovered";

    $("endingCollection").replaceChildren();

    Object.entries(endings).forEach(([id, ending]) => {
        if (!unlocked.has(id)) {
            return;
        }

        const card = document.createElement("div");

        card.className = "endingCard" +
            (current === id ? " current" : "");

        const img = new Image();

        img.src = "images/" + ending.image + ".jpg";
        img.alt = ending.title;

        card.append(
            img,
            textElement(
                "small",
                current === id
                    ? "CURRENT ENDING"
                    : "DISCOVERED"
            ),
            textElement("h4", ending.title),
            textElement("p", ending.type + " ending")
        );

        $("endingCollection").append(card);
    });
}

function finish(id) {
    if (finished || !endings[id]) {
        return;
    }

    finished = true;

    const run = {
        ending: id,
        decisions: [...decisions],
        clues: [...clues],
        inventory: [...inventory],
        scores: scores(),
        journey: [...journey],
        date: new Date().toISOString()
    };

    saved.push(run);

    save("unknownCallerV3Runs", saved);

    $("ending").textContent = endings[id].title;
    $("summary").textContent = endings[id].summary;

    picture($("endingImage"), endings[id].image);

    $("stats").replaceChildren(
        stat("Decisions made", decisions.length),
        stat("Evidence collected", clues.size),
        stat("Endings discovered", unlockedEndings().size)
    );

    const [name, description] = personality();

    $("personality").textContent = name;
    $("profileText").textContent = description;

    renderEvidence($("finalClues"), true);
    renderMap(id);
    renderCollection(id);
    updateHome();

    $("story").hidden = true;
    $("results").hidden = false;

    renderCharts();
    syncPlaythrough(run);

    $("results").scrollIntoView();
}

async function syncPlaythrough(run) {
    let stored = false;
    try {
        const response = await fetch("/api/playthroughs", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(run)
        });
        if (!response.ok) throw new Error("Save failed: " + response.status);
        stored = true;
    } catch (error) {
        console.error(error);
    }
    try {
        const response = await fetch("/api/stats", { cache: "no-store" });
        if (!response.ok) throw new Error("Statistics failed: " + response.status);
        const data = await response.json();
        if (!data.endings || !Number.isFinite(data.total)) throw new Error("Invalid statistics");
        if (!finished || saved[saved.length - 1] !== run) return;
        renderCharts(data);
        if (!stored) $("scope").textContent += " Your latest playthrough could not be saved online.";
    } catch (error) {
        console.error(error);
        if (!finished || saved[saved.length - 1] !== run) return;
        $("scope").textContent = "Community results unavailable. Showing local playthroughs." + (stored ? " Your playthrough was saved online." : " Your playthrough was saved locally only.");
    }
}

function renderCharts(globalStats = null) {
    charts.forEach(chart => chart.destroy());

    charts = [];

    const unlocked = unlockedEndings();
    const ids = Object.keys(endings).filter(id => unlocked.has(id));
    const counts = ids.map(id => globalStats ? Number(globalStats.endings[id] || 0) : saved.filter(run => run.ending === id).length);
    const labels = ids.map(id => endings[id].title);
    const visibleColors = ids.map(id => endingColors[Object.keys(endings).indexOf(id)]);
    if (globalStats) {
        const unknown = Object.keys(endings).filter(id => !unlocked.has(id)).reduce((sum, id) => sum + Number(globalStats.endings[id] || 0), 0);
        if (unknown > 0) {
            counts.push(unknown);
            labels.push("Unknown Outcomes");
            visibleColors.push("#888888");
        }
    }
    const total = counts.reduce((a, b) => a + b, 0);

    let investigationCount = 0;

    const investigationJourney = [0];

    decisions.forEach((decision, index) => {
        const previousEvidence = journey[index][1];
        const currentEvidence = journey[index + 1][1];

        if (currentEvidence > previousEvidence) {
            investigationCount++;
        }

        investigationJourney.push(
            Math.round(
                investigationCount / (index + 1) * 100
            )
        );
    });

    const investigationScore = decisions.length
        ? Math.round(investigationCount / decisions.length * 100)
        : 0;

    const profileScores = [
        risk,
        investigationScore,
        trustScore
    ];

    $("scoreSummary").textContent =
        "Risk: " + risk + "% · " +
        "Investigation: " + investigationScore + "% · " +
        "Trust: " + trustScore + "%";

    $("distribution").replaceChildren();

    labels.forEach((name, index) => {
        const row = document.createElement("div");

        row.className = "legendRow";

        const label = document.createElement("span");

        const swatch = document.createElement("i");

        swatch.style.background = visibleColors[index];

        label.append(swatch, name);

        const percentage = total
            ? (counts[index] / total * 100).toFixed(1)
            : "0.0";

        row.append(
            label,
            textElement(
                "strong",
                counts[index] + " (" + percentage + "%)"
            )
        );

        $("distribution").append(row);
    });

    $("scope").textContent =
        globalStats ? total + " completed playthroughs across all players." : total + " local playthroughs. Connecting to community results…";

    if (!window.Chart) {
        return;
    }

    Chart.defaults.color = "#ccc";

    const base = {
        responsive: true,
        maintainAspectRatio: false
    };

    charts.push(
        new Chart($("radar"), {
            type: "radar",
            data: {
                labels: [
                    "Risk",
                    "Investigation",
                    "Trust"
                ],
                datasets: [{
                    label: "Your profile",
                    data: profileScores,
                    borderColor: "#ef6666",
                    backgroundColor: "#ef666644",
                    pointBackgroundColor: colors,
                    pointRadius: 5
                }]
            },
            options: {
                ...base,
                scales: {
                    r: {
                        min: 0,
                        max: 100,
                        grid: {
                            color: "#444"
                        },
                        angleLines: {
                            color: "#444"
                        },
                        pointLabels: {
                            color: "#ddd",
                            font: {
                                size: 13
                            }
                        },
                        ticks: {
                            stepSize: 25,
                            backdropColor: "transparent"
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        callbacks: {
                            afterLabel(context) {
                                return context.dataIndex === 1
                                    ? "Percentage of decisions that uncovered new evidence"
                                    : "";
                            }
                        }
                    }
                }
            }
        })
    );

    const centerText = {
        id: "centerText",

        afterDraw(chart) {
            const { ctx, chartArea } = chart;

            const x =
                (chartArea.left + chartArea.right) / 2;

            const y =
                (chartArea.top + chartArea.bottom) / 2;

            ctx.save();

            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillStyle = "#ffffff";
            ctx.font = "bold 30px Arial";

            ctx.fillText(total, x, y - 8);

            ctx.fillStyle = "#aaaaaa";
            ctx.font = "12px Arial";

            ctx.fillText("PLAYTHROUGHS", x, y + 18);

            ctx.restore();
        }
    };

    charts.push(
        new Chart($("donut"), {
            type: "doughnut",
            data: {
                labels: labels,
                datasets: [{
                    data: counts,
                    backgroundColor: visibleColors,
                    borderColor: "#151515",
                    borderWidth: 3,
                    hoverOffset: 8
                }]
            },
            plugins: [centerText],
            options: {
                ...base,
                cutout: "70%",
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        })
    );

    charts.push(
        new Chart($("journey"), {
            type: "line",
            data: {
                labels: [
                    "Start",
                    ...decisions.map(
                        (decision, index) => "D" + (index + 1)
                    )
                ],
                datasets: [
                    {
                        label: "Risk",
                        data: journey.map(point => point[0]),
                        borderColor: colors[0],
                        backgroundColor: colors[0],
                        pointRadius: 3,
                        pointHoverRadius: 6,
                        tension: .25
                    },
                    {
                        label: "Investigation",
                        data: investigationJourney,
                        borderColor: colors[1],
                        backgroundColor: colors[1],
                        pointRadius: 3,
                        pointHoverRadius: 6,
                        tension: .25
                    },
                    {
                        label: "Trust",
                        data: journey.map(point => point[2]),
                        borderColor: colors[2],
                        backgroundColor: colors[2],
                        pointRadius: 3,
                        pointHoverRadius: 6,
                        tension: .25
                    }
                ]
            },
            options: {
                ...base,
                interaction: {
                    mode: "index",
                    intersect: false
                },
                plugins: {
                    tooltip: {
                        callbacks: {
                            title(items) {
                                const index = items[0].dataIndex;

                                return index === 0
                                    ? "Beginning of story"
                                    : decisions[index - 1].title;
                            },

                            afterBody(items) {
                                const index = items[0].dataIndex;

                                return index === 0
                                    ? ""
                                    : decisions[index - 1].label;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        min: 0,
                        max: 100,
                        grid: {
                            color: "#333"
                        },
                        ticks: {
                            callback: value => value + "%"
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        title: {
                            display: true,
                            text: "Decision number"
                        }
                    }
                }
            }
        })
    );
}

$("start").onclick = start;

$("restart").onclick = start;

$("next").onclick = () => {
    if (!nextScene) {
        return;
    }

    const target = nextScene;

    if (endings[target]) {
        finish(target);
    } else {
        show(target);

       requestAnimationFrame(() => {
    $("choices").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});
    }
};

$("storyLink").onclick = event => {
    if ($("story").hidden) {
        event.preventDefault();
        start();
    }
};

$("resultsLink").onclick = event => {
    if ($("results").hidden) {
        event.preventDefault();

        alert("Complete the story to view your case report.");
    }
};

picture($("heroImage"), "bedroom");

updateHome();

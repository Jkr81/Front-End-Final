
require("dotenv").config();

const express = require("express");
const path = require("path");
const { createClient } = require("@supabase/supabase-js");

const app = express();
const port = process.env.PORT || 3000;

const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
);

app.use(express.json({ limit: "256kb" }));

app.use("/images", express.static(path.join(__dirname, "images")));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/style.css", (req, res) => {
    res.sendFile(path.join(__dirname, "style.css"));
});

app.get("/script.js", (req, res) => {
    res.sendFile(path.join(__dirname, "script.js"));
});

app.get("/api/health", async (req, res) => {
    const { error } = await supabase
        .from("playthroughs")
        .select("id")
        .limit(1);

    if (error) {
        console.error(error.message);

        return res.status(500).json({
            connected: false
        });
    }

    res.json({
        connected: true,
        message: "Supabase is connected"
    });
});

app.post("/api/playthroughs", async (req, res) => {supabase.from("playthroughs").insert(
    const {
        ending,
        decisions,
        clues,
        inventory,
        scores,
        journey
    } = req.body;

    const validEndings = [
        "party",
        "reveal",
        "safe",
        "ruined",
        "second",
        "mystery"
    ];

    if (
        !validEndings.includes(ending) ||
        !Array.isArray(decisions) ||
        decisions.length === 0 ||
        decisions.length > 100 ||
        !Array.isArray(clues) ||
        !Array.isArray(inventory) ||
        !Array.isArray(scores) ||
        !Array.isArray(journey)
    ) {
        return res.status(400).json({
            error: "Invalid playthrough data"
        });
    }

    const { data, error } = await supabase
        .from("playthroughs")
        .insert({
            ending,
            decisions,
            clues,
            inventory,
            scores,
            journey,
            decision_count: decisions.length
        })
        .select("id")
        .single();

    if (error) {
        console.error(error.message);

        return res.status(500).json({
            error: "Could not save playthrough"
        });
    }

    res.status(201).json({
        success: true,
        id: data.id
    });
});

app.get("/api/stats", async (req, res) => {
    const endings = [
        "party",
        "reveal",
        "safe",
        "ruined",
        "second",
        "mystery"
    ];

    const counts = {};

    try {
        for (const ending of endings) {
            const { count, error } = await supabase
                .from("playthroughs")
                .select("id", {
                    count: "exact",
                    head: true
                })
                .eq("ending", ending);

            if (error) {
                throw error;
            }

            counts[ending] = count || 0;
        }

        const total = Object.values(counts)
            .reduce((sum, count) => sum + count, 0);

        res.json({
            total,
            endings: counts
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            error: "Could not load statistics"
        });
    }
});

app.listen(port, "0.0.0.0", () => {
    console.log("Unknown Caller running on port " + port);
});

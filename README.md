
# Unknown Caller — Front End Final

## Project Links

- [Live Website](https://unknown-caller.onrender.com)
- [GitHub Repository](https://github.com/Jkr81/Front-End-Final)

## Project Overview

For my final project, I expanded on what I created for my midterm project, Unknown Caller, into a data-driven interactive story where the decisions users make affect what happens to the protagonist.

The original website was a simple clickable storyline based on my own film script. For the final, I introduced branching scenarios, risk and reward decisions, evidence collection, and multiple endings.

Each completed playthrough is saved in a database and used to create visualizations showing how different players respond to the same situations.

## Main Features

- Interactive storyline with multiple endings
- Decisions involving risk, investigation, and trust
- Evidence collection and unlockable choices
- Dialogue variations for replayability
- Personalized decision profile
- Global ending statistics
- Decision map and personal ending collection
- Responsive, cinematic interface

## Data Visualizations

I used Chart.js to create three main visualizations:

- **Radar Chart:** Displays the player's risk, investigation, and trust scores.
- **Doughnut Chart:** Compares endings across all completed playthroughs.
- **Line Chart:** Shows how the player's scores change throughout the story.

Undiscovered endings are hidden to maintain the mystery and encourage replayability.

## Sources Used

- HTML, CSS, and JavaScript
- Chart.js
- Node.js and Express
- Supabase
- LocalStorage
- Render
- GitHub

## Database and Deployment

I used Express to handle GET and POST requests and Supabase to store completed playthroughs, including decisions, endings, evidence, and scores.

LocalStorage is used to maintain the player's personal ending collection and dialogue history.

The website is deployed on Render and was successfully tested across different browsers. During testing, four completed playthroughs were displayed on the website and confirmed in Supabase.

## Development Process

Based on feedback from my checkpoint presentation, I expanded the storyline, introduced more meaningful decisions, improved the evidence system, and redesigned the data visualizations.

My goal was to combine my interests in film, game design, interactive storytelling, and data visualization into a single experience.

## Demo Video

https://youtu.be/Jgx8kThBddc
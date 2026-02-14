const express = require('express');
const app = express();
app.use(express.json());

const story = require('./story.json');

let sessions = [];


app.get('/story', (req, res) => {
    res.json(story);
})
app.post('/start', (req, res) => {

    const newSession = {
        id: Date.now().toString(),
        currentIndex: 0,
        isActive: true
    };

    sessions.push(newSession);

    res.json({
        sessionId: newSession.id,
        message: story[0],
        options: ["enter", "leave"]
    });
});
app.post('/choice', (req, res) => {
    const { sessionId, choice } = req.body;

    const session = sessions.find(s => s.id === sessionId);

    if (!session || !session.isActive) {
        return res.status(400).json({ message: "Session not found" });
    }

    if (choice === "leave") {
        session.isActive = false;
        return res.json({ message: "You left the game." });
    }

    if (choice === "enter") {
        session.currentIndex++;

        if (session.currentIndex >= story.length) {
            session.isActive = false;
            return res.json({ message: "Story finished!" });
        }

        return res.json({
            message: story[session.currentIndex],
            options: ["enter", "leave"]
        });
    }
});
app.listen(3000, () => {
    console.log("Server running on port 3000");
});

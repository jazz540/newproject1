const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Mock AI endpoint to generate contrasting perspectives
app.post('/api/analyze', (req, res) => {
    const { topic } = req.body;

    if (!topic) {
        return res.status(400).json({ error: 'Topic is required' });
    }

    console.log(`Analyzing topic: ${topic}`);

    // Mocking an AI response for the sake of the project
    // In a real app, you would call OpenAI, Gemini, or Claude here.
    const mockResponse = {
        topic: topic,
        perspectives: [
            {
                id: 1,
                viewpoint: "Economic Realism",
                summary: "While the proposed idea may seem beneficial on the surface, the economic ramifications suggest a potential downturn in efficiency.",
                arguments: [
                    "Increased short-term costs outweigh long-term theoretical gains.",
                    "Disrupts established supply chains leading to potential inflation.",
                    "Historical precedents show a 30% failure rate for similar models."
                ],
                confidence: 88,
                sentiment: "critical"
            },
            {
                id: 2,
                viewpoint: "Social Constructivism",
                summary: "This approach fundamentally ignores the socio-cultural fabric. A top-down implementation rarely succeeds without grassroots buy-in.",
                arguments: [
                    "Fails to address localized community needs.",
                    "May inadvertently widen the digital divide.",
                    "Assumes a monolithic culture which doesn't reflect reality."
                ],
                confidence: 92,
                sentiment: "skeptical"
            },
            {
                id: 3,
                viewpoint: "Techno-Optimism (Contrarian to pessimistic topics)",
                summary: "Often, criticisms of new paradigms fail to account for exponential technological growth that mitigates early-stage issues.",
                arguments: [
                    "Initial friction is natural in any paradigm shift.",
                    "Market forces typically self-correct inefficiencies over 3-5 years.",
                    "Adoption curves are usually non-linear, meaning current data may be misleading."
                ],
                confidence: 75,
                sentiment: "optimistic"
            }
        ],
        aiConclusion: "The subject is highly polarized. A balanced approach should weigh the economic costs against the potential for long-term technological adaptation while ensuring community-level engagement."
    };

    // Simulate network delay
    setTimeout(() => {
        res.json(mockResponse);
    }, 1500);
});

app.listen(PORT, () => {
    console.log(`EchoBreaker backend running on http://localhost:${PORT}`);
});

// Fetch notification types for an app

import express from 'express';
import cors from 'cors';
import axios from "axios";
import { fetchCampaigns, fetchEmail, fetchEngagement, fetchJourneyTemplates, fetchMobileAppDetails, fetchNotificationTypes, fetchPerformance, fetchAnalytics } from "./api.js";


const app = express();
app.use(cors({
    origin: 'http://localhost:3000', // your frontend URL
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    credentials: true // allow cookies/authorization headers
}));




app.get('/hello', (req, res) => {
    res.json({ message: 'Hello, World!' });
});

app.get('/:appId/campaigns', async (req, res) => {

    const { appId } = req.params;
    const { ongoing, page, order, per_page } = req.query;

    console.log({ appId, ongoing, page, order, per_page });

    try {
        const result = await fetchCampaigns(
            appId,
            {
                ongoing: ongoing === 'true',
                page: Number(page) || 1,
                perPage: Number(per_page) || 8,
                order: order || 'desc'
            }
        );
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }


    // const response = await fetch(
    //   `http://localhost:3004/${appId}/campaigns?ongoing=true&page=1&order=desc&per_page=8`
    // )

    // const json = await response.text()

    // const payload = JSON.parse(json.length > 0 ? json : null, camelizeReviver)

    // return payload
});

app.get('/:appId/email', async (req, res) => {
    const { appId } = req.params;

    try {
        const result = await fetchEmail(appId, {});
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/:appId/engagement', async (req, res) => {
    const { appId } = req.params;
    const { range } = req.query;
    try {
        const result = await fetchEngagement(appId, { range: Number(range) || 7 });
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/:appId/journey_templates', async (req, res) => {
    const { appId } = req.params;
    try {
        const result = await fetchJourneyTemplates(appId);
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/:appId/performance', async (req, res) => {
    const { appId } = req.params;
    try {
        const result = await fetchPerformance(appId);
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/:appId', async (req, res) => {
    const { appId } = req.params;

    try {
        const result = await fetchMobileAppDetails(appId);

        console.log('this is the mobile app details:', result);
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// Route for notification types
app.get('/:appId/notification_types', async (req, res) => {
    const { appId } = req.params;
    try {
        const result = await fetchNotificationTypes(appId);
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.get('/:appId/analytics', async (req, res) => {
    const { appId } = req.params;
    const { range } = req.query;

    try {
        const response = await fetchAnalytics(appId, { range });
        res.json(response);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: err.message });
    }
});


app.listen(3004, () => {
    console.log('Server is running on http://localhost:3004');
});
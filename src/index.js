// Fetch notification types for an app

import express from 'express';
import cors from 'cors';
import axios from "axios";
import { fetchCampaigns, fetchEmail, fetchEngagement, fetchJourneyTemplates, fetchMobileAppDetails, fetchNotificationTypes, fetchPerformance, fetchAnalytics, fetchJourneys, fetchAttributions } from "./api.js";
import { dumbFetchAnalytics } from './dumbData.js';



const app = express();


app.use(cors({
    origin: 'http://localhost:3000', // your frontend URL
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    credentials: true // allow cookies/authorization headers
}));
app.use(express.json());



app.get('/hello', (req, res) => {
    res.json({ message: 'Hello, World!' }); 
});

// Route for fetching global settings
app.get('/global_settings', async (req, res) => {
  const { appId, key } = req.query;

  const url = `https://controlleopard.furiousapi.com/api/v2/global_settings?key=${encodeURIComponent(key || 'button_labels')}`;

  const headers = {
    'Accept': 'application/json',
    'Accept-Language': 'en-US,en;q=0.9',
    'Connection': 'keep-alive',
    'Content-Type': 'application/json',
    'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36',
    'Referer': `https://controlleopard.furiousapi.com/mobile/apps/${appId || ''}/campaigns/new_builder/push/68fe9ec732aca60a7cc259dd?step=2`,
    'Sec-Fetch-Dest': 'empty',
    'Sec-Fetch-Mode': 'cors',
    'Sec-Fetch-Site': 'same-origin',
    'sec-ch-ua': '"Google Chrome";v="141", "Not?A_Brand";v="8", "Chromium";v="141"',
    'sec-ch-ua-mobile': '?0',
    'sec-ch-ua-platform': '"macOS"',
    'Cookie': "user_token=69a2638a5f1d51d40f95be12f938c9c0de44; XSRF-TOKEN=lPEfat1ZYC3vDBEIPi4xs7Upxyocha%2BQ9b5aqR8RyB8m1BPl99UISf1QndBxQmlOyCO8xXbGRmFVvYJjFS9n%2Bg%3D%3D; _pulsate_session_cookie=ltE%2BPAvMqePPjZWdSjJ7EdB4ZO1iriJ4yXC4xEByyUOAIVSiSFAii3ekuktZy3ChkDFUpvngB33w7O3IN4gVATA%2Frgl%2Bs9sO4UHtJEW6Na2ckB8aOv2AjW4%2BEbSV%2FVsOJD5q2sPqZt94Nprw5jItUpnEUiuoUG2x%2BsNyo4bNAvpoH63k5z4aceJMvCS1PztiLMrhqWwBsXTE0dAeB4%2FRiLVo%2FvkBRYYYJ3po3rWcCf9t%2BoPG5Q41NEyevRxJ38AuQIUrVdu3kjgAnP2mZ0%2BYvHq4BxnuDCkDkz1KrH3U0w%3D%3D--67hYmeDyfjoFjxP0--5Q%2BoZMOcMp3OOZN7K3VnFA%3D%3D", // set your curl cookies here in .env
  };

  try {
    const response = await fetch(url, { method: 'GET', headers });
    const text = await response.text();

    // Sometimes the API sends invalid JSON; try to parse, else return raw
    try {
      const json = JSON.parse(text);
      return res.json(json);
    } catch {
      return res.send(text);
    }
  } catch (err) {
    console.error('❌ Failed to fetch global settings:', err);
    res.status(500).json({ error: err.message });
  }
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

    // Fetch email notifications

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

    // const response = await fetch(
    //     `http://localhost:3004/${appId}/engagement?range=${queryParams.range ?? ''}`
    // )

    // const json = await response.text()

    // const payload = JSON.parse(json.length > 0 ? json : null, camelizeReviver)
    // return payload
});



app.get('/:appId/journey_templates', async (req, res) => {
    // const { appId } = req.params;
    const appId = "6870db7332aca69f465c4490";
    console.log('Fetching journey templates for appId:', appId);
    try {
        const result = await fetchJourneyTemplates(appId);
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }

    // const response = await fetch(
    //     `http://localhost:3004/6870db7332aca69f465c4490/journey_templates`
    // )

    // const json = await response.text()

    // const payload = JSON.parse(json.length > 0 ? json : null, camelizeReviver)

    // return payload
});
app.get('/:appId/journeys', async (req, res) => {
    const { appId } = req.params;
    try {
        const result = await fetchJourneys(appId);
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/:appId/performance', async (req, res) => {
    const { appId } = req.params;
    try {
        const result = await fetchPerformance(appId);
        console.log('this is the performance data:', result);
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
    // const response = await fetch(`http://localhost:3004/${appId}/performnance`)

    // const json = await response.text()

    // const payload = JSON.parse(json.length > 0 ? json : null, camelizeReviver)

    // console.log('this is payload ', payload)
    // return payload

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
    // const response = await fetch(`http://localhost:3004/${appId}`)

    // const json = await response.text()

    // const payload = JSON.parse(json.length > 0 ? json : null, camelizeReviver)

    // return payload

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

    // const response = await fetch(`http://localhost:3004/${appId}/notification_types`)
    // const json = await response.text()
    // const payload = JSON.parse(json.length > 0 ? json : null, camelizeReviver)
    // return payload
});


app.get('/:appId/analytics', async (req, res) => {
    const { appId } = req.params;
    const { range } = req.query;

    try {
        // const response = await fetchAnalytics(appId, { range });
        res.json(dumbFetchAnalytics);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: err.message });
    }

    // const response = await fetch(`http://localhost:3004/${appId}/analytics?range=${queryParams.range ?? ''}`)
    // const json = await response.text()
    // const payload = JSON.parse(json.length > 0 ? json : null, camelizeReviver)
    // return payload
});




// Route for fetching attributions
app.get('/apps/:appId/attributions', async (req, res) => {
    console.log('amazing',)
    const { appId } = req.params;
    const { page, perPage, sort, order } = req.query;
    try {
        const result = await fetchAttributions(appId, {
            page: page ? Number(page) : undefined,
            perPage: perPage ? Number(perPage) : undefined,
            sort,
            order
        });

        console.log('this is attribution', result);
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }

    // const response = await fetch(
    //   `http://localhost:3004/${appId}/attribution`
    // )

    // const json = await response.text()

    // const payload = JSON.parse(json.length > 0 ? json : null, camelizeReviver)

    // return payload
});





app.listen(3004, () => {
    console.log('Server is running on http://localhost:3004');
});
   
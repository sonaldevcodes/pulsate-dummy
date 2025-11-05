export const fetchCampaigns = async (appId, params, abortSignal) => {
    const queryParams = new URLSearchParams({
        ongoing: params.ongoing ? 'true' : 'false',
        page: params.page ? params.page.toString() : '1',
        per_page: params.perPage ? params.perPage.toString() : '8',
        order: params.order || 'desc',
        sort: params.sort || 'created_at'
    });

    const url = `https://controlleopard.furiousapi.com/api/v2/apps/${appId}/dashboard_statistics/campaigns?${queryParams}`

    const headers = {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'User-Agent':
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Safari/537.36',
        Referer:
            'https://controlleopard.furiousapi.com/mobile/apps/5ae07be64753364695040000/dashboards/email',
        Cookie: [
            'user_token=2f2945ebe3d94090c37450e5e8ba0ddd02fe',
            'XSRF-TOKEN=VUHbT%2B2%2Bv3KUYsNhqlRv%2FkIxc76Noxo1DMxzJUFAFD3ru%2BUiK6HBuVjDtv3vGfTDcXZuV373XnQQQb0EQHplOQ%3D%3D',
            '_pulsate_session_cookie=B20xwuzdBs1dHRyR35yP2ocYz9%2B6aitxGq49yZEv%2FS%2BHKy9JrjythQbwsoa3lzVkgNpdq2Qn2MP%2B9ILw7ugGjT%2F8J4WRmFSFpvuXIsjPldy%2B%2BvW%2FwESEUScCml8X8VW9ResARJHQ8OHS1a45kd5n4LbpFpDaV2GP%2B6SNhjUubBqg72i0UmitLANXk%2FRQAjQwcpeiergMdnk%2BsmEygqaXROE265%2Banh%2F9o2UA8%2Fbl74UA4AOHbKGmBAArxMv3zqRcAD4TJ%2F7rIIqos8zIiVHqTTY1ppCcyWMO6Msr6DVTeA%3D%3D--ELdr3zsWVOCYr7xG--Jym%2F2HaEdC4Kw%2Fedvgv4pA%3D%3D'
        ].join('; ')
    }

    try {
        const res = await fetch(url, {
            method: 'GET',
            headers,
            signal: abortSignal
        })
        const json = await res.json()

        console.log('this is json', json)

        if (json.data && json.metadata) {
            return {
                data: json.data,
                metadata: json.metadata
            }
        } else {
            throw new Error("Response does not contain 'data' or 'metadata'")
        }
    } catch (err) {
        console.error('❌ Failed to fetch or parse JSON:', err)
        throw err
    }
}


export const fetchEngagement = async (appId, params, abortSignal) => {
    const url = `https://controljaguar.furiousapi.com/api/v2/apps/${appId}/dashboard_statistics/engagement?range=${params.range || 7}`;

    const headers = {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'User-Agent':
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36',
        Referer: `https://controljaguar.furiousapi.com/mobile/apps/${appId}/opportunities`,
        Cookie: [
            'user_token=b30511e656eaaa9b4e2b2063e37eb7c71123',
            'XSRF-TOKEN=KcWsDS48OD2oD1JQnR8LUxcEFqUQsv3B8QPEAE27vH3Tm6PTlfT17KymQ%2BFUR5CM%2FXlA6jf6cqlbt8jYQENcoQ%3D%3D',
            '_pulsate_session_cookie=OMtMTAii0F67HjR4bnoWvvbuOKev%2BCSMJ9PTKIE7db51x%2FkyQa366b13bGn%2BXKeFCygEij3Fa1nsyqD4uJQneW1rKGLi1BRp0mqRnsb55I830hHdYSC7Eee3e9N9WKv14j7bqtv%2BiR%2BHTUzjXbezNHaOqgIvPljReBthB4XLBtGhwvQmWo5veB%2BQGGwMm3HRybGgC6qAp7ntVa2hkv7koNX22DSZb4KSnTDVUXLsCP5mlUGE1F%2BTyZvFN6buIpniaqeqcE9h6FJkNrBvrx7FmgTGrffW9qmPgVhvGiRaVw%3D%3D--D26rHYtyoyYQpwG7--q19lDptgz62jBo%2FCp%2BZeXw%3D%3D'
        ].join('; ')
    };

    try {
        const res = await fetch(url, {
            method: 'GET',
            headers,
            signal: abortSignal
        });
        const json = await res.json();
        console.log('over',)
        console.dir(json, { depth: null, colors: true });
        return json;
    } catch (err) {
        console.error('❌ Failed to fetch or parse engagement JSON:', err);
        throw err;
    }
}


export const fetchEmail = async (appId, params, abortSignal) => {


    const url = `https://controlleopard.furiousapi.com/api/v2/apps/${appId}/dashboard_statistics/email`

    const headers = {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'User-Agent':
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Safari/537.36',
        Referer:
            'https://controlleopard.furiousapi.com/mobile/apps/5ae07be64753364695040000/dashboards/email',
        Cookie: [
            'user_token=2f2945ebe3d94090c37450e5e8ba0ddd02fe',
            'XSRF-TOKEN=VUHbT%2B2%2Bv3KUYsNhqlRv%2FkIxc76Noxo1DMxzJUFAFD3ru%2BUiK6HBuVjDtv3vGfTDcXZuV373XnQQQb0EQHplOQ%3D%3D',
            '_pulsate_session_cookie=B20xwuzdBs1dHRyR35yP2ocYz9%2B6aitxGq49yZEv%2FS%2BHKy9JrjythQbwsoa3lzVkgNpdq2Qn2MP%2B9ILw7ugGjT%2F8J4WRmFSFpvuXIsjPldy%2B%2BvW%2FwESEUScCml8X8VW9ResARJHQ8OHS1a45kd5n4LbpFpDaV2GP%2B6SNhjUubBqg72i0UmitLANXk%2FRQAjQwcpeiergMdnk%2BsmEygqaXROE265%2Banh%2F9o2UA8%2Fbl74UA4AOHbKGmBAArxMv3zqRcAD4TJ%2F7rIIqos8zIiVHqTTY1ppCcyWMO6Msr6DVTeA%3D%3D--ELdr3zsWVOCYr7xG--Jym%2F2HaEdC4Kw%2Fedvgv4pA%3D%3D'
        ].join('; ')
    }

    try {
        const res = await fetch(url, {
            method: 'GET',
            headers,
            signal: abortSignal
        })
        const json = await res.json()

        console.log('this is json', json)

        return json
    } catch (err) {
        console.error('❌ Failed to fetch or parse JSON:', err)
        throw err
    }
}

export const fetchMobileAppDetails = async (appId, abortSignal) => {
    const url = `https://controljaguar.furiousapi.com/mobile/apps/${appId}`;

    const headers = {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'User-Agent':
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36',
        Referer: `https://controljaguar.furiousapi.com/mobile/apps/${appId}/opportunities`,
        Cookie: [
            'user_token=b30511e656eaaa9b4e2b2063e37eb7c71123',
            'XSRF-TOKEN=KcWsDS48OD2oD1JQnR8LUxcEFqUQsv3B8QPEAE27vH3Tm6PTlfT17KymQ%2BFUR5CM%2FXlA6jf6cqlbt8jYQENcoQ%3D%3D',
            '_pulsate_session_cookie=OMtMTAii0F67HjR4bnoWvvbuOKev%2BCSMJ9PTKIE7db51x%2FkyQa366b13bGn%2BXKeFCygEij3Fa1nsyqD4uJQneW1rKGLi1BRp0mqRnsb55I830hHdYSC7Eee3e9N9WKv14j7bqtv%2BiR%2BHTUzjXbezNHaOqgIvPljReBthB4XLBtGhwvQmWo5veB%2BQGGwMm3HRybGgC6qAp7ntVa2hkv7koNX22DSZb4KSnTDVUXLsCP5mlUGE1F%2BTyZvFN6buIpniaqeqcE9h6FJkNrBvrx7FmgTGrffW9qmPgVhvGiRaVw%3D%3D--D26rHYtyoyYQpwG7--q19lDptgz62jBo%2FCp%2BZeXw%3D%3D'
        ].join('; ')
    };

    try {
        const res = await fetch(url, {
            method: 'GET',
            headers,
            signal: abortSignal
        });
        return await res.json();
    } catch (err) {
        console.error('❌ Failed to fetch mobile app details:', err);
        throw err;
    }
};

export const fetchJourneyTemplates = async (appId, abortSignal) => {
    const url = `https://controlleopard.furiousapi.com/api/v2/apps/${appId}/journey_templates`;

    const headers = {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'User-Agent':
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36',
        Referer: `https://controlleopard.furiousapi.com/mobile/apps/${appId}/opportunities`,
        Cookie: [
            'user_token=9471fc74b13371129b7af4988ff3b3a778d1',
            'XSRF-TOKEN=xULh%2BxngWKgc2kEVC%2BF8TPLAwZpxpS1t4DHJ3m0f1vueyZw4gE%2FVheeenD7oAtVd5QXKNyK11SOvfbQHlESFOA%3D%3D',
            '_pulsate_session_cookie=W2t4yy2C4sgauwZWge3vgRqku7Ju5F7qTcazW0KJYpuMqzS4h%2B%2FgmSnP%2FWT3ZywyzG76ThiWjzgniYUYAc9Bwqpd7dIiQF21e2ZrK1CWvSh4kEY5u7Utp6thc%2Bc23oOjDQCo8Rfn0m2bbzWYvMZ7F7eLdlyjY14WUYpF4wvZrjaN1CcG0AVt0AewhU%2BeEpZq41CRVh45Yy31CkOQudPDY6nEl1m%2BE4iTR9%2B8bxrt315sLNqjT7zwouN%2BTiEUN0YQ7CZTIlFKhEEMrIJMLjcuaUOw9tJK%2BASNVO9iyaQx%2BA%3D%3D--Djm1cHPXhTKNYZAF--DdV1yKEXYFfh9fUZaliSvQ%3D%3D'
        ].join('; ')
    };

    try {
        const res = await fetch(url, {
            method: 'GET',
            headers,
            signal: abortSignal
        });
        return await res.json();
    } catch (err) {
        console.error('❌ Failed to fetch journey templates:', err);
        throw err;
    }
};

export const fetchJourneys = async (appId, params = {}, abortSignal) => {
    const queryParams = new URLSearchParams({
        page: params.page ? params.page.toString() : '1',
        per_page: params.perPage ? params.perPage.toString() : '50',
        order: params.order || 'desc'
    });

    const url = `https://controlleopard.furiousapi.com/api/v2/apps/${appId}/journeys?${queryParams}`;

    const headers = {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'User-Agent':
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36',
        Referer: `https://controlleopard.furiousapi.com/mobile/apps/${appId}/journeys`,
        Cookie: [
            'user_token=d551a9484157a34a9f04d8e1fbd3df54468b',
            'XSRF-TOKEN=AUsgv9ERZItcHIuNP3CfoF2TVJfhe2gUsH305KK9l4sURd30ugWVCnWPiNomVm4QyPwKsKfU4cF1TtofcYHpKQ%3D%3D',
            '_pulsate_session_cookie=KEObrNQTRAXElZEfkFiOg0AB5c0%2BJdvi53msJv1sTyS%2FQqp31gHcyJFy%2FVI0UdBCNv7RKwDXTiGojblZ3Je7P9h0GmLCz5dX9uakOBkgjMCuh5H%2FMknN23VJHFXzN1paoiVJjRa5XlAh092aqrxl7zR8su6H5c2maxgpSSHcHD8tcToiXqtq32QNiaRzf7jiLKHPSccsCFIx1Q9OlJGootNJBrMtXRbfEZb5gPryPVt0lYiUdXGpmm7z%2Bu8l7vZhH80ng%2BJL8jjdPqNTtCUMRyZpv0itDTCMOFVU4dvWvg%3D%3D--1VBDXi3je7WGESjY--R42A%2B2VTq%2B8SBrq2erMQsA%3D%3D'
        ].join('; ')
    };

    try {
        const res = await fetch(url, {
            method: 'GET',
            headers,
            signal: abortSignal
        });
        const json = await res.json();
        return json;
    } catch (err) {
        console.error('❌ Failed to fetch journeys:', err);
        throw err;
    }
};

export const fetchNotificationTypes = async (appId, abortSignal) => {
    const url = `https://controlleopard.furiousapi.com/api/v2/apps/${appId}/dashboard_statistics/notification_types`;
    const headers = {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'User-Agent':
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Safari/537.36',
        Referer:
            `https://controlleopard.furiousapi.com/mobile/apps/${appId}/opportunities`,
        Cookie: [
            'user_token=684030eb405683bcc79a89e15915803eb684',
            'XSRF-TOKEN=LUwbvnzjIbAjfr4OMOeEKSNkTnpjr%2FoP%2BAzNKfzeYZ9yRuWYzPUogfFSZhXuYLh94XE4xhoI4qsFWf%2F5mWWtXA%3D%3D',
            '_pulsate_session_cookie=xchG9AjLcEqR%2BGyP7pZUnGs0fkxoFDWCDuPB2tFnbzL2tU95J119Ml2os2LA2csQALUFjWIvHQdaRWLzPLPJUgItAch2duuBLqEyzgJ3bHybfmUhqEeEYdqwfSowK%2FVyGcdx0%2B1YFNTBP7RgpJf004jdTVm1SfqQngIc1G8P5MkYkkXRbxbkccNbLGOy4mM0CUe0kpBT%2BOXLKX3p6uGEgU1DDEIfmGFMdXxuxQ5FwUnPwxO1MlC2Xov4Z3lbpFi8HLRkA%2FoWyCiFZwNEZRa03zVotk%2BMqXlFGS%2Bz4o4YNQ%3D%3D--RMxAw20x%2FWrWWwVD--0hqW2%2B6QfMvjb%2F%2BNRcMeNg%3D%3D'
        ].join('; ')
    };
    try {
        const res = await fetch(url, {
            method: 'GET',
            headers,
            signal: abortSignal
        });
        return await res.json();
    } catch (err) {
        console.error('❌ Failed to fetch notification types:', err);
        throw err;
    }
};

export const fetchPerformance = async (appId, abortSignal) => {
    const url = `https://controlleopard.furiousapi.com/api/v2/apps/${appId}/dashboard_statistics/performance`;

    const headers = {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'User-Agent':
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36',
        Referer: `https://controlleopard.furiousapi.com/mobile/apps/${appId}/journeys`,
        Cookie: [
            'user_token=d551a9484157a34a9f04d8e1fbd3df54468b',
            'XSRF-TOKEN=AUsgv9ERZItcHIuNP3CfoF2TVJfhe2gUsH305KK9l4sURd30ugWVCnWPiNomVm4QyPwKsKfU4cF1TtofcYHpKQ%3D%3D',
            '_pulsate_session_cookie=KEObrNQTRAXElZEfkFiOg0AB5c0%2BJdvi53msJv1sTyS%2FQqp31gHcyJFy%2FVI0UdBCNv7RKwDXTiGojblZ3Je7P9h0GmLCz5dX9uakOBkgjMCuh5H%2FMknN23VJHFXzN1paoiVJjRa5XlAh092aqrxl7zR8su6H5c2maxgpSSHcHD8tcToiXqtq32QNiaRzf7jiLKHPSccsCFIx1Q9OlJGootNJBrMtXRbfEZb5gPryPVt0lYiUdXGpmm7z%2Bu8l7vZhH80ng%2BJL8jjdPqNTtCUMRyZpv0itDTCMOFVU4dvWvg%3D%3D--1VBDXi3je7WGESjY--R42A%2B2VTq%2B8SBrq2erMQsA%3D%3D'
        ].join('; ')
    };

    try {
        const res = await fetch(url, {
            method: 'GET',
            headers,
            signal: abortSignal
        });
        return await res.json();
    } catch (err) {
        console.error('❌ Failed to fetch performance:', err);
        throw err;
    }

    // const response = await fetch(
    //     `http://localhost:3004/6870db7332aca69f465c4490/performance`
    // )

    // const json = await response.text()

    // const payload = JSON.parse(json.length > 0 ? json : null, camelizeReviver)

    // console.log('this is payload ', payload)
    // return payload
};

export const fetchAnalytics = async (appId, options) => {
    const range = options.range || 7;
    const url = `https://controlleopard.furiousapi.com/api/v2/apps/${appId}/dashboard_statistics/analytics?range=${range}`;
    const headers = {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0',
        // You might need to pass cookies or auth tokens here if the API requires it
        'Cookie': 'user_token=8a5d92de38180a77ea0c39c58d3e8b5272b5; XSRF-TOKEN=...; _pulsate_session_cookie=...'
    };
    const res = await fetch(url, {
        method: 'GET',
        headers
    });
    const json = await res.json();
    return json;
}

export const fetchAttributions = async (appId, params = {}, abortSignal) => {
    const queryParams = new URLSearchParams();
    if (params.page) queryParams.append('page', params.page.toString());
    if (params.perPage) queryParams.append('per_page', params.perPage.toString());
    if (params.order) queryParams.append('order', params.order);
    if (params.sort) queryParams.append('sort', params.sort);

    const url = `https://controlleopard.furiousapi.com/api/v2/apps/${appId}/dashboard_statistics/attributions${queryParams.toString() ? '?' + queryParams.toString() : ''}`;

    const headers = {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'User-Agent':
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Safari/537.36',
        Referer:
            `https://controlleopard.furiousapi.com/mobile/apps/${appId}/dashboards/attributions`,
        Cookie: [
            'user_token=2f2945ebe3d94090c37450e5e8ba0ddd02fe',
            'XSRF-TOKEN=VUHbT%2B2%2Bv3KUYsNhqlRv%2FkIxc76Noxo1DMxzJUFAFD3ru%2BUiK6HBuVjDtv3vGfTDcXZuV373XnQQQb0EQHplOQ%3D%3D',
            '_pulsate_session_cookie=B20xwuzdBs1dHRyR35yP2ocYz9%2B6aitxGq49yZEv%2FS%2BHKy9JrjythQbwsoa3lzVkgNpdq2Qn2MP%2B9ILw7ugGjT%2F8J4WRmFSFpvuXIsjPldy%2B%2BvW%2FwESEUScCml8X8VW9ResARJHQ8OHS1a45kd5n4LbpFpDaV2GP%2B6SNhjUubBqg72i0UmitLANXk%2FRQAjQwcpeiergMdnk%2BsmEygqaXROE265%2Banh%2F9o2UA8%2Fbl74UA4AOHbKGmBAArxMv3zqRcAD4TJ%2F7rIIqos8zIiVHqTTY1ppCcyWMO6Msr6DVTeA%3D%3D--ELdr3zsWVOCYr7xG--Jym%2F2HaEdC4Kw%2Fedvgv4pA%3D%3D'
        ].join('; ')
    };

    try {
        const res = await fetch(url, {
            method: 'GET',
            headers,
            signal: abortSignal
        });
        const json = await res.json();
        return json;
    } catch (err) {
        console.error('❌ Failed to fetch attributions:', err);
        throw err;
    }
};

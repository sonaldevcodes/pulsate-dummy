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
    const url = `https://controlleopard.furiousapi.com/api/v2/apps/${appId}/dashboard_statistics/engagement?range=${params.range || 7}`;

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
    const url = `https://controlleopard.furiousapi.com/mobile/apps/${appId}`;

    const headers = {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'User-Agent':
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Safari/537.36',
        Referer:
            `https://controlleopard.furiousapi.com/mobile/apps/${appId}/opportunities`,
        Cookie: [
            'user_token=ab6cccfc49330540584a4e7ee7d203bd077e',
            'XSRF-TOKEN=vE%2FZNOEUzIqM%2FafUFTyHAQOmO%2BasgNNTTwjNJLUUpFUOP%2FSxPdlVP9bGPKFShO3%2FoSvnlA4sonrIJ8R3CjJ9Lw%3D%3D',
            '_pulsate_session_cookie=M4PVW1of2ghx4Rf7c5VC0ooOZYly9qcfaIhxdW3GGvMxJLO8%2FAgNl7DsBk3334okpHeE8hVD%2FLMUXOXRedlhRqiCHTpDO5aOqBsESwc2OmJb2sQ0U2SRHTi9XhCIYqUdgftMtoE7nzenH2Gcc1UI%2BKWKIdqJvukFAZeesqShRDbWLC17Xk29B43%2FdtJ5S18N87b92AYi5CdAuBQj8DQFCzk%2FypMQKrbqvOu%2FEcB3y4h7WJwyuV4y2FV0EFasIELtzRV813Fj1u5CXUgDIVMXFoclKnvMiqM6bg%2FzpIcYVg%3D%3D--TBrwcIc5qIU6JwQJ--Ub2gP7q8Yh2EVZJyqji7tA%3D%3D'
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
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Safari/537.36',
        Referer: `https://controlleopard.furiousapi.com/mobile/apps/${appId}/opportunities`,
        Cookie: [
            'user_token=f87c05cf23cea99eda5ede9efbe6cad99356',
            'XSRF-TOKEN=Z3JxZA2Eir4Ng4PkrrvQQPqVRgZehF%2FQq7tDS66%2B%2BSw4eI9CvZKDj9%2BvW%2F9wPOwUOIAwuicjR3RW7nGbywU17w%3D%3D',
            '_pulsate_session_cookie=3HzRyixBn%2BAVeTc%2FtCUrBZN6drY6t10JR%2BkG2A2PM6XRuUxVdGBJc%2FBM%2BpvtPlcQY29%2BQvyUqjN7bmCFPWuJDQs%2B8E%2BMFB%2BkHQeubdOmGjcSi8sRcdZE9ZFuVX3fgCPWmllGdX8y%2FcbKXPS3QSg6krHfiI9feplUzFTS8vYMijiu8Z8s7jtq59xBJ%2BlPmYANXnoylDQDSoc5%2BaPVmwyge1KZ0eKha2HCb2ybhouwxpvKedKQ1m4AQIz4hPHY0VkZYzcw1LLzfGLJxUWvHFQB84fXGyuXPSETdmHcKY%2BgWg%3D%3D--7ofS%2FUuWaUMWoz7q--cjB1017gF075PBWbS9KCqw%3D%3D'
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
        console.error('❌ Failed to fetch performance:', err);
        throw err;
    }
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

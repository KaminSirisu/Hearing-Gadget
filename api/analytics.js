/* global process */
// Runs on Vercel's servers, not in the browser, so the Vercel token is never sent to visitors.
import { createClient } from '@supabase/supabase-js';

const VERCEL_API = 'https://api.vercel.com/v1/query/web-analytics/visits';
const DAYS = 7;
const DAY_MS = 24 * 60 * 60 * 1000;

export async function GET(request) {
    try {
        // 1. Only a logged-in admin may read the numbers (public sign-up must stay off in Supabase)
        const accessToken = request.headers.get('authorization')?.replace('Bearer ', '');
        if (!accessToken) return Response.json({ error: 'Not logged in' }, { status: 401 });

        const supabase = createClient(process.env.VITE_SUPABASE_URL, process.env.VITE_SUPABASE_ANON_KEY);
        const { data: { user }, error } = await supabase.auth.getUser(accessToken);
        if (error || !user) return Response.json({ error: 'Not logged in' }, { status: 401 });

        // 2. The last 7 days, today included (Vercel groups days in UTC)
        const now = Date.now();
        const firstDay = Math.floor(now / DAY_MS) * DAY_MS - (DAYS - 1) * DAY_MS;
        const params = new URLSearchParams({
            projectId: process.env.ANALYTICS_PROJECT_ID,
            since: String(firstDay),
            until: String(now),
        });
        if (process.env.ANALYTICS_TEAM_ID) params.set('teamId', process.env.ANALYTICS_TEAM_ID);

        // 3. "count" gives unique visitors for the whole week, "aggregate" gives one row per day.
        // Adding up the daily rows would count a returning visitor more than once.
        // The total asks up to the start of tomorrow: with "until: now" it returned 0 on a day that had
        // visitors, most likely because Vercel rounds the end of the range down and drops today.
        const countParams = new URLSearchParams(params);
        countParams.set('until', String(firstDay + DAYS * DAY_MS));

        const [total, daily] = await Promise.all([
            queryVercel(`count?${countParams}`),
            queryVercel(`aggregate?${params}&by=day`),
        ]);

        // Days with no visits may be missing from Vercel's rows, so build all 7 and fill with 0
        const trend = Array.from({ length: DAYS }, (_, i) => {
            const date = new Date(firstDay + i * DAY_MS).toISOString().slice(0, 10);
            const row = daily.find((item) => item.timestamp.startsWith(date));
            return { date: date.slice(5), visitors: row?.visitors ?? 0 };
        });

        return Response.json({ count: total.visitors, trend });
    } catch (error) {
        console.error('Analytics request failed:', error);
        return Response.json({ error: 'Analytics unavailable' }, { status: 502 });
    }
}

async function queryVercel(path) {
    const response = await fetch(`${VERCEL_API}/${path}`, {
        headers: { Authorization: `Bearer ${process.env.ANALYTICS_TOKEN}` },
    });
    if (!response.ok) throw new Error(`Vercel API ${response.status}: ${await response.text()}`);

    const { data } = await response.json();
    return data;
}

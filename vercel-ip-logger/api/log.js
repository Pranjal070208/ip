import { kv } from "@vercel/kv";

export default async function handler(req, res) {
    if (req.method !== "POST") return res.status(405).end();

    const data = req.body;

    const entry = {
        time: new Date().toISOString(),
        ip: data.ip || data.ip_address || "",
        city: data.city || "",
        region: data.region || "",
        country: data.country_name || "",
        org: data.org || ""
    };

    await kv.lpush("logs", JSON.stringify(entry));

    res.status(200).json({ success: true });
}

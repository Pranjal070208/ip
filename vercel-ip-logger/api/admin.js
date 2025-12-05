import { kv } from "@vercel/kv";

export default async function handler(req, res) {
    const pass = req.query.pass;

    if (pass !== "admin123") {
        return res.status(401).send("Unauthorized");
    }

    const logs = await kv.lrange("logs", 0, -1);
    const parsed = logs.map(item => JSON.parse(item));

    res.setHeader("Content-Type", "application/json");
    res.send(JSON.stringify(parsed, null, 2));
}

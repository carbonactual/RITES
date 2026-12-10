// ABBA compilation contract. Read-only. Grants no authority.
// Law: carbonactual/abba canon/ABBA_ONE_COMPILATION_LAW.md
const CONTRACT = {
  "agent": "ABBA",
  "ecosystem": "Carbon Actual",
  "contract": "ABBA-COMPILATION-CONTRACT-v1",
  "module": "RITES",
  "division": 15,
  "divisions": [
    15
  ],
  "surface": "https://rites-platform.vercel.app",
  "entities": [],
  "canon": [
    "ABBA_ONE_COMPILATION_LAW.md",
    "HAPI_VALUE_TAXONOMY.md"
  ],
  "presence": true,
  "boundary": "read-only; grants no authority; writes require a sealed grant",
  "capabilities": [
    "content assets",
    "estates",
    "records"
  ],
  "health": "live",
  "verified": "2026-12-10"
};

module.exports = (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'GET') return res.status(405).json({ error: 'GET only' });
  res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=300');
  return res.status(200).json(CONTRACT);
};

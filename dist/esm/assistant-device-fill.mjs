export const name="assistant-device-fill";
export const id="dl_7a2b0939d2e4094575e6";
export const url=new URL("../icons/development/ai-robots/assistant-device/assistant-device-fill.svg?v=67696c2686308296b6b5de3bcd9869094973ad3ffe1bdddfd43003827fe7cdc2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

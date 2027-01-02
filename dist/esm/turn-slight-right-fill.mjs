export const name="turn-slight-right-fill";
export const id="dl_8880c344c02fc6cb7be8";
export const url=new URL("../icons/arrows/turns-curves/turn-slight-right/turn-slight-right-fill.svg?v=5a5a645f57de16f26fff7c63c86ac94da937762dcb86e9090882118bef07ccd5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

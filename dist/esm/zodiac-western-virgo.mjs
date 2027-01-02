export const name="zodiac-western-virgo";
export const id="dl_60a37129485a4571b8dd";
export const url=new URL("../icons/icons/zodiac-western-virgo/zodiac-western-virgo.svg?v=2e2c3d7e1a492f56fd825efaf0e38d3ba482cbf57c3d19621b5c8c593e0c3efb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

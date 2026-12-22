export const name="zodiac-indian-makara-thin";
export const id="dl_2c8e8a07db684f8f9dd3";
export const url=new URL("../icons/icons/zodiac-indian-makara/zodiac-indian-makara-thin.svg?v=1394dadf3a2de217e7e6e0529203069e994557776abc679bc5476adfa2945982",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

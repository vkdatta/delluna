export const name="zodiac-western-gemini-fill";
export const id="dl_f715f0ab5ba14c96bbf3";
export const url=new URL("../icons/icons/zodiac-western-gemini/zodiac-western-gemini-fill.svg?v=093775590009c8f2e5734a541df908bf952144602e00e94b97b3298d9a2a95e5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

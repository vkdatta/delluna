export const name="zodiac-western-scorpio-light";
export const id="dl_e60a50cd6e1b4a6383d7";
export const url=new URL("../icons/icons/zodiac-western-scorpio/zodiac-western-scorpio-light.svg?v=9e57a503c61b3436f17b0b6e0f52fcbbc8b1901b290e09731daaa23585128742",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

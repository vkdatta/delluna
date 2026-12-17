export const name="zodiac-western-gemini-bold";
export const id="dl_f9dab20eb05e408683ba";
export const url=new URL("../icons/icons/zodiac-western-gemini/zodiac-western-gemini-bold.svg?v=dfa2815867f36ad21976b06fb2e0065807352bfe59d229e069de5916a5a4114b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="zodiac-gemini";
export const id="dl_a97159f7fb4740499c64";
export const url=new URL("../icons/symbols/zodiac-astrology/zodiac-gemini/zodiac-gemini.svg?v=dfa2815867f36ad21976b06fb2e0065807352bfe59d229e069de5916a5a4114b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

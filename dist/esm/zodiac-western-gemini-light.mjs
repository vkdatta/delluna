export const name="zodiac-western-gemini-light";
export const id="dl_4a16260949bc496081b9";
export const url=new URL("../icons/icons/zodiac-western-gemini/zodiac-western-gemini-light.svg?v=29569067b0b89db876e2a7809baeeb3ffe9503f45f3967a0ecd92e3bede51452",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

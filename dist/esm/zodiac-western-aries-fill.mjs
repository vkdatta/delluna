export const name="zodiac-western-aries-fill";
export const id="dl_d7d95e474b17475b82b9";
export const url=new URL("../icons/icons/zodiac-western-aries/zodiac-western-aries-fill.svg?v=13c0aca1e48f2ff1e3ce62dcc01204de8975e5cb35212a0953e467f00b9e6754",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

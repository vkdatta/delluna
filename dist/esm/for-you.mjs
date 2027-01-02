export const name="for-you";
export const id="dl_f6e9a844a13499b80f94";
export const url=new URL("../icons/symbols/ratings-favorites/for-you/for-you.svg?v=147f1a011702c9d7898111aaaa284ac1c1587b467d1e4457256639d02dc1bb73",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

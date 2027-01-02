export const name="explicit";
export const id="dl_c58a8667d3c3fd5bf12c";
export const url=new URL("../icons/symbols/ratings-favorites/explicit/explicit.svg?v=47762ea87f0e346c4fcb0925607bbd5c56b98e154fe289f71c0b6d61c806edf0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

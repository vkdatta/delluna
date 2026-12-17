export const name="heart-straight-break-thin";
export const id="dl_a55935ab37844341a6f1";
export const url=new URL("../icons/symbols/ratings-favorites/heart-straight-break/heart-straight-break-thin.svg?v=d3fa68d8d578041584be1e9e551e4fd4a0fd57c4eb3002884dbec1812abd4a41",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

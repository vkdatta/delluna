export const name="calendar-dots-thin";
export const id="dl_b360bc1a44cf4c2291f5";
export const url=new URL("../icons/time/calendar-events/calendar-dots/calendar-dots-thin.svg?v=f1169f0f4006ee1dc2fe2d663303f7d203cde569e7bed901591e192921dab7f3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="ramp-right-fill";
export const id="dl_d22dda72c6ea5d903284";
export const url=new URL("../icons/arrows/straight/ramp-right/ramp-right-fill.svg?v=2a796aae9b0b136b435435d239f2ef826f799e98b8587f54b2d0100eb2345d0e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

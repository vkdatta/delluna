export const name="early-on";
export const id="dl_5d2b0cd5bacea42beca2";
export const url=new URL("../icons/time/clocks-timers/early-on/early-on.svg?v=2da98d874b0e38a5e46f042509d0d835edf0ca2db446e355903f2cc6740d3306",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

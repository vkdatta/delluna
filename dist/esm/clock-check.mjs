export const name="clock-check";
export const id="dl_c660bff51f984bfeb766";
export const url=new URL("../icons/time/clocks-timers/clock-check/clock-check.svg?v=80b6a103830fcae2ac88f0bf07cbf4e5bd784c5a6d6eb008d02bc6194afb8318",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

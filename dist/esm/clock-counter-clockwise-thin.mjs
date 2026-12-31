export const name="clock-counter-clockwise-thin";
export const id="dl_52987e9bf6dd4963a0d4";
export const url=new URL("../icons/time/clocks-timers/clock-counter-clockwise/clock-counter-clockwise-thin.svg?v=533527d90c34ae89d8a9dbeee76dafbe30ba9fa0f83c56be73c2fdab5e8eddf1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

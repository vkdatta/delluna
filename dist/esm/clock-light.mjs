export const name="clock-light";
export const id="dl_09ca976ab99845a0a17e";
export const url=new URL("../icons/time/clocks-timers/clock/clock-light.svg?v=54651e7a959c0fff191dbd0c00f7cfb1bd81b9bebc7b5acb494cb94063f017ed",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

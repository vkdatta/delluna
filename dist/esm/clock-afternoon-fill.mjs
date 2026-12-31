export const name="clock-afternoon-fill";
export const id="dl_1eebdb5161b845db8908";
export const url=new URL("../icons/time/clocks-timers/clock-afternoon/clock-afternoon-fill.svg?v=3fc87f582e29b2f189ce86f2e24f5b2dea752a530f205a4ed430789e568f8c05",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

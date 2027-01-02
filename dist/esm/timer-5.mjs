export const name="timer-5";
export const id="dl_440a84f648a5a5526482";
export const url=new URL("../icons/time/clocks-timers/timer-5/timer-5.svg?v=b10ecc4a0bfb48103396c0eaeefbfc64d53200b16136cfc84bfab219d156160e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

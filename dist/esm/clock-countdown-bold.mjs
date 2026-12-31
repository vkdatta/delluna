export const name="clock-countdown-bold";
export const id="dl_87d401be6b5d497d8332";
export const url=new URL("../icons/time/clocks-timers/clock-countdown/clock-countdown-bold.svg?v=0f4f3b5fe030fcfa27e172639b7ec3c70814502ca73712da064d61f2c3601bad",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

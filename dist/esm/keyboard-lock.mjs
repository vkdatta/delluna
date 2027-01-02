export const name="keyboard-lock";
export const id="dl_f38a35f6ffbd03a64a83";
export const url=new URL("../icons/devices/computers/keyboard-lock/keyboard-lock.svg?v=7ff42ec48209ad9e531279398ee38c477d7e9fb893fb125d5830d3743758778f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="tilt-arrow-up";
export const id="dl_d4fb0998e9086746be46";
export const url=new URL("../icons/arrows/straight/tilt-arrow-up/tilt-arrow-up.svg?v=c35a5b00776d7d2fa0fd5d5003e399fad1fa63a99343b2c092402e3ba770a044",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

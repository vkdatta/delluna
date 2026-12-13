export const name="hourglass-simple-medium-fill";
export const id="dl_14d7cc22f47f4c2fa77b";
export const url=new URL("../icons/time/clocks-timers/hourglass-simple-medium/hourglass-simple-medium-fill.svg?v=fc06bd5263d06f2f8a264a2e667d8b3138c21addd2cc9f06202982ccb0a1d99a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

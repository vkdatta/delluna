export const name="cell-signal-full-bold";
export const id="dl_f0d01c8b2b0943f789b5";
export const url=new URL("../icons/mobile/cellular-signal/cell-signal-full/cell-signal-full-bold.svg?v=bdf6ca724d4bef9dd409884e4b17316d71690b463db94b303261c6f0a87b06de",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

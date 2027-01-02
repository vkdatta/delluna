export const name="hot-tub-fill";
export const id="dl_bec8f63976f20642c89e";
export const url=new URL("../icons/health-medical/fitness-wellness/hot-tub/hot-tub-fill.svg?v=6555c92c9f699ba58a24540a8e62b318f2e5696a2f5984141e59b2c299fcbf2b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="walk-fill";
export const id="dl_d97950b73e3cf74f9e9a";
export const url=new URL("../icons/health-medical/fitness-wellness/walk/walk-fill.svg?v=8ecc785089cd02d2089ad43a4bf781cdde5ba107e2a36d833ddcc5f129c2057e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

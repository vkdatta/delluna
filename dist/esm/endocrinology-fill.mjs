export const name="endocrinology-fill";
export const id="dl_0b784769ed7427031bb2";
export const url=new URL("../icons/health-medical/anatomy-specialties/endocrinology/endocrinology-fill.svg?v=eca1d5698653edb0174210a80552cd283b263a7ebbf3a36717a28c886b43192b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

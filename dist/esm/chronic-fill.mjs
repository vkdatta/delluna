export const name="chronic-fill";
export const id="dl_16dfebcc1784a3547870";
export const url=new URL("../icons/health-medical/fitness-wellness/chronic/chronic-fill.svg?v=5bd02bc60cd304b1e8c0beab2d12e9c05a52e527f87ab56cff22955aec74ab21",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

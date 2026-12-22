export const name="horizontal-align-center-fill";
export const id="dl_2f6a36d0bcdbfe168520";
export const url=new URL("../icons/ui/alignment-distribution/horizontal-align-center/horizontal-align-center-fill.svg?v=d09e0bcb24fc2066d147cfd894e6672040e6f298b8825ff6240f051a90022f38",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="matter-fill";
export const id="dl_52263decc3dd5b1a41e4";
export const url=new URL("../icons/smart-home/sensors-detectors/matter/matter-fill.svg?v=b3eff1533d19c46e5b4009b66a19a615dcdd145a2df9f73a5e209b0c5a36f8ae",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

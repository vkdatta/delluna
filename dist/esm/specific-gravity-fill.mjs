export const name="specific-gravity-fill";
export const id="dl_3dfc500db87a75e9dd0f";
export const url=new URL("../icons/health-medical/science-lab/specific-gravity/specific-gravity-fill.svg?v=3dcbab8dd78b7fabe00e95d7120823e118229f8e2efd1a5ed878a9d61c653d2c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

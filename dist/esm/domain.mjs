export const name="domain";
export const id="dl_20fb30b3b6c3a4413aaf";
export const url=new URL("../icons/maps-places/buildings/domain/domain.svg?v=6101c8eea4aa0a2a9442807eb84ce2cccfe48768a23ae4a153a3d2f0e3d5684b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

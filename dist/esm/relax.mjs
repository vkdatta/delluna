export const name="relax";
export const id="dl_f1d08f1bedc8e63a940e";
export const url=new URL("../icons/health-medical/fitness-wellness/relax/relax.svg?v=934565ba56d3d2381eb210a91777e9a8c926b37c21b3285beedfcdbc003f4a12",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

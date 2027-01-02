export const name="sports-cricket";
export const id="dl_e06ae071e6536cd89c68";
export const url=new URL("../icons/leisure/sports/sports-cricket/sports-cricket.svg?v=bbfd178016975bd0f0309bf02105c1d1a7abe8a8394eb2249810c27fb29ddaa0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

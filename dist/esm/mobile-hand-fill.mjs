export const name="mobile-hand-fill";
export const id="dl_55db1658d586e0c24f27";
export const url=new URL("../icons/mobile/phone/mobile-hand/mobile-hand-fill.svg?v=461045a78ae1d0b5448ed4d576d94cf8ad352e885c739227cbb5df3c4ee00db2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="light-group-2-fill";
export const id="dl_20b2bb9a005824bca916";
export const url=new URL("../icons/people/groups-community/light-group-2/light-group-2-fill.svg?v=263cca4951c2db5d161e2f440bbe6b2fb2c159501c49ac9d4cfb2ff737e521a1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="nest-multi-room";
export const id="dl_1557bc38008d5a91db26";
export const url=new URL("../icons/smart-home/nest-devices/nest-multi-room/nest-multi-room.svg?v=bb55d016329354b168c1a1d614378eed0dd61496a8a0e88a3cd5f826b87729a3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

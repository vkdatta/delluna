export const name="cable-car-bold";
export const id="dl_94d938ae5f0a4b55a82b";
export const url=new URL("../icons/transport/public-transit/cable-car/cable-car-bold.svg?v=d5dbbb8063613ac31f41b9060ccc5388df40a99fc96a20188b1d9055c0a05662",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

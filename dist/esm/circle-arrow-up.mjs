export const name="circle-arrow-up";
export const id="dl_b7747da2acda4e3fbec8";
export const url=new URL("../icons/arrows/in-circle-square/circle-arrow-up/circle-arrow-up.svg?v=a6fe32f1504ef3d28d19a0a68cdc932c4c82c12df1ffcdad2e24699d2d030fd9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="table-restaurant";
export const id="dl_797698089edc85092289";
export const url=new URL("../icons/smart-home/doors-windows-furniture/table-restaurant/table-restaurant.svg?v=28305c20004d98b0ffb3d47681491c5204ad4716f4db8ee17fc6250fcf9c466a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

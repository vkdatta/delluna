export const name="move-item-fill";
export const id="dl_8e16baa77e356d485ce4";
export const url=new URL("../icons/arrows/move-resize/move-item/move-item-fill.svg?v=39b9d75668136ae61f3fb9fe4b266565847280b1284b52f285396c9838313272",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

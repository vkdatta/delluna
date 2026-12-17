export const name="crop_rotate";
export const id="dl_188cf210524d4b28a064";
export const url=new URL("../icons/media/image-editing/crop_rotate/crop_rotate.svg?v=252c817f7ae6859025903196ba581799a394c8043e0ca5e53787cf59548def54",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

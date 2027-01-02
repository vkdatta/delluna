export const name="crop-rotate";
export const id="dl_188cf210524d4b28a064";
export const url=new URL("../icons/media/image-editing/crop-rotate/crop-rotate.svg?v=0ca00d725128c6c3e6e79058cd7b3dbaa9fd7dc42413c945935d4cc61b2f1e17",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

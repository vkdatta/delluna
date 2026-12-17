export const name="eyeglasses-bold";
export const id="dl_2f1a705525d4478f9548";
export const url=new URL("../icons/leisure/fashion/eyeglasses/eyeglasses-bold.svg?v=afa32923b661fbc95f12e49ff5829909c9a54876a5ad9c99e95fda92d9083127",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

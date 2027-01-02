export const name="dining";
export const id="dl_8615c96eae465a6fb6b0";
export const url=new URL("../icons/food-drink/food/dining/dining.svg?v=b3ac9207fbf14bf0221946d30f045e1a03adf299c1c78ad258b0de5602dd83ed",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

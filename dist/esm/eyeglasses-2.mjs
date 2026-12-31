export const name="eyeglasses-2";
export const id="dl_27ce25cdc33c7f494456";
export const url=new URL("../icons/leisure/fashion/eyeglasses-2/eyeglasses-2.svg?v=ffa9ad4a602ab735ffc43e347d9fc1ce39da15b4597af616d81eb900fd432f8b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

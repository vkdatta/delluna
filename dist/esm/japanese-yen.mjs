export const name="japanese-yen";
export const id="dl_2ebe0219c0ca49649c0c";
export const url=new URL("../icons/food-drink/food/japanese-yen/japanese-yen.svg?v=c74690dfa3f9dec89f307842e432aadab2486effeb6b553de047f82420a74261",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

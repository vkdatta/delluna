export const name="eyeglasses-2";
export const id="dl_27ce25cdc33c7f494456";
export const url=new URL("../icons/leisure/fashion/eyeglasses-2/eyeglasses-2.svg?v=c6ba174c6b312a68b85ed05a1e5436b625d7fc351d260c25680c79ae3c0e9da0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="toast";
export const id="dl_6b1decb00e94c4f067a0";
export const url=new URL("../icons/food-drink/food/toast/toast.svg?v=b02102991a3912e42ff90416c44810c16f097349c8d41bb9a8c96e66ff5b9f73",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

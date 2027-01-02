export const name="toast-fill";
export const id="dl_f0457b9c388cafe14c3e";
export const url=new URL("../icons/food-drink/food/toast/toast-fill.svg?v=601c6161ffb006d18626885ad0a4a52dceb451c13f7f81da93d83adbe42b75c3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

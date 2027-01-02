export const name="dine-lamp";
export const id="dl_99c1025846e9ac4a67de";
export const url=new URL("../icons/food-drink/food/dine-lamp/dine-lamp.svg?v=3255741a18f64b504b1c60bd57cbda78e18437307bc157219594d21f7ebb8831",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="swap-driving-apps-wheel-fill";
export const id="dl_a2c4286d81386bf08080";
export const url=new URL("../icons/arrows/swap-sync/swap-driving-apps-wheel/swap-driving-apps-wheel-fill.svg?v=058aa47457161fcddaf279ccc9ae1da085c49c75ffda70ff21d899a0dfed1655",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

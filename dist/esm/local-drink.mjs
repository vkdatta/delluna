export const name="local-drink";
export const id="dl_9e64b4c17f836082991d";
export const url=new URL("../icons/food-drink/drinks/local-drink/local-drink.svg?v=94e21ad50f166543e770aa76c6829d3b77cf9fe7beb4390cd72aba5d5599ecba",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

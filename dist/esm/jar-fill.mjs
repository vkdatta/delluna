export const name="jar-fill";
export const id="dl_90570785c03f4b2791ca";
export const url=new URL("../icons/food-drink/food/jar/jar-fill.svg?v=c20e7a94f288422e563b6b8e65c3a383bdac648f227b957d9de76ee43bde1163",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

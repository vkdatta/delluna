export const name="grocery-fill";
export const id="dl_2060b318c9b33b8ccee2";
export const url=new URL("../icons/food-drink/food/grocery/grocery-fill.svg?v=ddb9a26f6be921941967b9b7996ac5acb03f3ee7da316ff180b9af32a90a1360",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

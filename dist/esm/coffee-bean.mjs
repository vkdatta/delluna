export const name="coffee-bean";
export const id="dl_e40acac1d4ce4e34865d";
export const url=new URL("../icons/food-drink/drinks/coffee-bean/coffee-bean.svg?v=3e0ae6ef6a7f49f3239b035ced95d9f3f948834b1ed2e687855a1105aafdf645",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

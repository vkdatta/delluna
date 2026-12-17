export const name="bag";
export const id="dl_f3f4d227204e4c80970e";
export const url=new URL("../icons/finance-commerce/shopping-retail/bag/bag.svg?v=2c621c0dd75aeb3a676abd3384c10eb1f764cd41d5a783ae29d7e7bf8e43ef6a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="kebab-dining-fill";
export const id="dl_761b74fdb0df538ffaab";
export const url=new URL("../icons/food-drink/food/kebab-dining/kebab-dining-fill.svg?v=34fcf7cfb578cc0487aaca5cc62b41cde972bef3377b9033f102b3e37d415639",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

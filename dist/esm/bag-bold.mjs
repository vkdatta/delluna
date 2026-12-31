export const name="bag-bold";
export const id="dl_e3c0b9aef9cf404bb237";
export const url=new URL("../icons/finance-commerce/shopping-retail/bag/bag-bold.svg?v=baeabf466e321a57cccdc20e58de32d8ad32a3b86b937652792ab40d608fc925",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

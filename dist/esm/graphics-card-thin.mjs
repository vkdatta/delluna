export const name="graphics-card-thin";
export const id="dl_07daf49b09584738bc83";
export const url=new URL("../icons/finance-commerce/payments-cards/graphics-card/graphics-card-thin.svg?v=a387a50ccea379749aeb63528cd65cbe205faea42dcd689c017e7040b257119c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

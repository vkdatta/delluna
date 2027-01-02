export const name="bag-light";
export const id="dl_c3d2505cf78d4efbbc52";
export const url=new URL("../icons/finance-commerce/shopping-retail/bag/bag-light.svg?v=c467307cb05a3f34246988d75f03d23b07b4b3c9614016ebfcc174c729bba67a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

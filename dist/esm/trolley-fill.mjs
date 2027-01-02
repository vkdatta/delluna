export const name="trolley-fill";
export const id="dl_01229383b6b2d82670bc";
export const url=new URL("../icons/finance-commerce/shopping-retail/trolley/trolley-fill.svg?v=b56c28e4e21dca72a580cfda9598be38427b3906854211c1bcc01b80ec49c995",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

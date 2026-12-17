export const name="ticket-x";
export const id="dl_94e2ba5e6e934e6898f6";
export const url=new URL("../icons/finance-commerce/shopping-retail/ticket-x/ticket-x.svg?v=50b2d768112e379a65fde9b8bdb7cbc54b11e9bf5a7f0ab3425883ee49a38eba",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

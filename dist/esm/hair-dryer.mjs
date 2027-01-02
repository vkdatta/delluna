export const name="hair-dryer";
export const id="dl_f5b78fcc7fa84fa79617";
export const url=new URL("../icons/smart-home/appliances-kitchen/hair-dryer/hair-dryer.svg?v=26a09ca37692730814fa1270d76b9ed27b81b88563c5e85226e4d0a3dcad388b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

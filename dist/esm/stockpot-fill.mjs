export const name="stockpot-fill";
export const id="dl_cab5bfb5f8adc30ff20e";
export const url=new URL("../icons/smart-home/appliances-kitchen/stockpot/stockpot-fill.svg?v=88b1f247f0d020e902379b21631a4d13841fb43edc43f561f867738c7ac46081",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

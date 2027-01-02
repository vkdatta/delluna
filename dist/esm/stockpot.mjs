export const name="stockpot";
export const id="dl_e667a84e04059aedf186";
export const url=new URL("../icons/smart-home/appliances-kitchen/stockpot/stockpot.svg?v=3efa6c8f9af63e2cc6c5e23cffb64ec58bc17250f1d6a47736758d6991e7191c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

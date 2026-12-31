export const name="vacuum-2-on";
export const id="dl_9efd90d6924d589e375b";
export const url=new URL("../icons/smart-home/appliances-kitchen/vacuum-2-on/vacuum-2-on.svg?v=296a8b7b08a4a8dbecb82662f3182afa7f1d7a44f7fdfefaf8d078275eee3cc6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

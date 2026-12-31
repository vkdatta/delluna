export const name="arrows-out-line-horizontal-fill";
export const id="dl_96e16b51a16543ab9f65";
export const url=new URL("../icons/arrows/swap-sync/arrows-out-line-horizontal/arrows-out-line-horizontal-fill.svg?v=89dbf90042ddb213a686d0ecc55d6f5c3798c3abe4bb50dd75a5771b0c2bc102",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

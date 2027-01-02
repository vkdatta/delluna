export const name="sheets-rtl";
export const id="dl_31a67bafbb9a4fd93940";
export const url=new URL("../icons/ui/windows-tabs/sheets-rtl/sheets-rtl.svg?v=94870eb780c684d38b8572e384db7405343cad81604b39054d39614c485d4f90",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

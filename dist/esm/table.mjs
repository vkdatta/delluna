export const name="table";
export const id="dl_be699e1d5dec4e464bdc";
export const url=new URL("../icons/text-editing/tables/table/table.svg?v=56065721fdb1dc0749014ca9c66fa413f6182156c92e83adbfcb783428c2c8e3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

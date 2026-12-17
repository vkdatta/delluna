export const name="pants-duotone";
export const id="dl_da4d976d18d74c39bd4c";
export const url=new URL("../icons/leisure/fashion/pants/pants-duotone.svg?v=1c8ef727a1e854c12bedc2682b282291157b5c6953eac655579b13c0dcaa28e7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

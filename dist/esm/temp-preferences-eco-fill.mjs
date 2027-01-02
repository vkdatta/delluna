export const name="temp-preferences-eco-fill";
export const id="dl_be3f8d00b08bba0d7a77";
export const url=new URL("../icons/ui/settings/temp-preferences-eco/temp-preferences-eco-fill.svg?v=e8f7a58199489cec5e8ff8ac30c21694ab5f7ec206dafca47dee9276b6c5108e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

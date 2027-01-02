export const name="temp-preferences-eco";
export const id="dl_1df6cbc7e3da230cf12b";
export const url=new URL("../icons/ui/settings/temp-preferences-eco/temp-preferences-eco.svg?v=777ef2906a9ae105a25e6c4492fc53c168bf38b7837bce1aa1e5c9030c064a5b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

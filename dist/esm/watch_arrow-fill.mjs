export const name="watch_arrow-fill";
export const id="dl_bf25d02a82bd85f59cd4";
export const url=new URL("../icons/devices/tablets-wearables/watch_arrow/watch_arrow-fill.svg?v=70d64513ed1cc59f9a5553c4431bc0ac07edebee0d6f5599098dcfea2e68ea8e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

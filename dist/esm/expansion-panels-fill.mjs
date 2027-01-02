export const name="expansion-panels-fill";
export const id="dl_5a9d93b4e477fd93d300";
export const url=new URL("../icons/ui/layout-panels/expansion-panels/expansion-panels-fill.svg?v=03e6ae7a47c183f055076f02af1347a5edc06e6a9d6b1c0bcc23909b825955bf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

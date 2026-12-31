export const name="restore-from-trash-fill";
export const id="dl_6a01f839e400bf12c02a";
export const url=new URL("../icons/ui/actions/restore-from-trash/restore-from-trash-fill.svg?v=070ece31e07aa808c90c513b2c4fd506fe3948846256359aff825ce00b734db2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

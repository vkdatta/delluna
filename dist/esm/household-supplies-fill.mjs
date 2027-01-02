export const name="household-supplies-fill";
export const id="dl_c1c678b44beaea1f8cbd";
export const url=new URL("../icons/smart-home/appliances-kitchen/household-supplies/household-supplies-fill.svg?v=28606fc9d4ac3f35794688bd7ac3d4ab790dba92f206500864a2f927ad62f98e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

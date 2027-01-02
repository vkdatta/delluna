export const name="cell-signal-high-fill";
export const id="dl_6ba2ddbdc0484b7fb5a4";
export const url=new URL("../icons/mobile/cellular-signal/cell-signal-high/cell-signal-high-fill.svg?v=183eacda455765547233aedb7721475fe5d2e34ab491b3aeac95e96e99308414",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

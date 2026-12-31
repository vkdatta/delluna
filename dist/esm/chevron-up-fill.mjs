export const name="chevron-up-fill";
export const id="dl_dbf1486413ce4771a8b3";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-up/chevron-up-fill.svg?v=6da176cb998dfe912b0f2e6da5f270034cb2e7e8f324911d4cf314ac083ad053",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

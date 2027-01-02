export const name="sdk-fill";
export const id="dl_9cf8002ae8b6b151dc9c";
export const url=new URL("../icons/development/code/sdk/sdk-fill.svg?v=0af51088ad36808490b3fb67fa75d8011f55449fb9085dbe17d8f933d424bb76",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

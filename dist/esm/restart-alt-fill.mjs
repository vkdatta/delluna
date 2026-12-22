export const name="restart-alt-fill";
export const id="dl_eec968765273b332af0c";
export const url=new URL("../icons/arrows/swap-sync/restart-alt/restart-alt-fill.svg?v=a52cf24dc065313726d91559a85b5eeac03b09c6ca3764b1b0feb8248e6adab0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

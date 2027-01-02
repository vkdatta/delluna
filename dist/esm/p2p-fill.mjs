export const name="p2p-fill";
export const id="dl_e53e8a06f655aeaa8563";
export const url=new URL("../icons/development/code/p2p/p2p-fill.svg?v=20628925eddac60c789a6f3207ef510dfe20d69a941d839e812085ae5b979aab",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

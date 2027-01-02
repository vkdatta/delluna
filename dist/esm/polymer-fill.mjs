export const name="polymer-fill";
export const id="dl_0ac7251c7990d287e98a";
export const url=new URL("../icons/tools-energy/hand-tools/polymer/polymer-fill.svg?v=817a15a7f000a131f01cd9f70e232b8049dea9095fa661f4a5cea7120d7470c2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

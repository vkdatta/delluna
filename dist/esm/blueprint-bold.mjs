export const name="blueprint-bold";
export const id="dl_72d3802c63194da193ce";
export const url=new URL("../icons/tools-energy/hand-tools/blueprint/blueprint-bold.svg?v=fae8a52119c94b34924ddcb3963e4d6732d3b14ee4caccd5dd8657ffa3b7e2bd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="planet-fill";
export const id="dl_22dd56d04b41ccb3901b";
export const url=new URL("../icons/nature/space-landscape-fire/planet/planet-fill.svg?v=29b207d1c072506dedee7835eb877562ab06ad4b8b539966531fa62ceca2cf40",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

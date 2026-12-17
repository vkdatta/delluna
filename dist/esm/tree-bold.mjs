export const name="tree-bold";
export const id="dl_23214afeb0636aee7e52";
export const url=new URL("../icons/nature/plants-trees/tree/tree-bold.svg?v=3d18a354856a8fabb90ca07a3cd65ad5005b6b88d54cd6dcc53c70de62977081",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="flower-lotus-thin";
export const id="dl_26af8a4ce02945c28caf";
export const url=new URL("../icons/nature/plants-trees/flower-lotus/flower-lotus-thin.svg?v=aace75abe4ed80ffb0f2ab575f043862a2e51cdb87cb1de390251deefd486cf4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

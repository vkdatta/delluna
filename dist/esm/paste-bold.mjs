export const name="paste-bold";
export const id="dl_9f440ef3aeed481982c3";
export const url=new URL("../icons/cut-copy-paste-delluna-weights/paste/paste-bold.svg?v=cdc341a288919926edd69a1a2e3a485730fa0ea79315ba5605114fdc38ae839c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

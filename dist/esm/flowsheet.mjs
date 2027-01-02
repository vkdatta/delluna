export const name="flowsheet";
export const id="dl_fe2ea23467fc9655fb36";
export const url=new URL("../icons/development/code/flowsheet/flowsheet.svg?v=974326b6c53cb51ec74c30b9a43a1a632ff54df399adb326a2f936634ecbde0b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

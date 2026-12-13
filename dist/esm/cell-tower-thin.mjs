export const name="cell-tower-thin";
export const id="dl_ab59841681fe425db5ae";
export const url=new URL("../icons/mobile/cellular-signal/cell-tower/cell-tower-thin.svg?v=5750ebb58dc2429440c563edf0ae6a35830703adde3786a3179043b004ce6c77",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

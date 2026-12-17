export const name="cell-tower";
export const id="dl_dba7d3ebad504c6b970e";
export const url=new URL("../icons/mobile/cellular-signal/cell-tower/cell-tower.svg?v=d6fdf8c3987ee9253cc890f4abbc0a28e792d6c96504a1ac5452e75afea5a941",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

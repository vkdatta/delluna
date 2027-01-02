export const name="flight-class-fill";
export const id="dl_bdec28a846acb916b24d";
export const url=new URL("../icons/transport/air-sea/flight-class/flight-class-fill.svg?v=f654d035f38426550f79766122e8702247914d7c0dd6451e4db75763d696c3e1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

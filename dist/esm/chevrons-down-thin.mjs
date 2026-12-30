export const name="chevrons-down-thin";
export const id="dl_1402de8dd3eb4b1a9160";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-down/chevrons-down-thin.svg?v=176384a4562a3b8e0a48f82ef1dd0e633e132021b2c6efc365df4db70db228a3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

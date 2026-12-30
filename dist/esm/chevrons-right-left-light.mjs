export const name="chevrons-right-left-light";
export const id="dl_c66f7452f25f406b8eb7";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-right-left/chevrons-right-left-light.svg?v=5388ff58b55660b48030ecaa72dae48f9fd6d32bdc88f9488ac90c70fed27e9f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

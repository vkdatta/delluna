export const name="chevrons-down-up-thin";
export const id="dl_4eaade6a0c90481f8a9c";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-down-up/chevrons-down-up-thin.svg?v=83a8cc42e6d3bb503c9b3bb9f2be0f90bf5da14327d2b18239421e2e37b06247",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="chevrons-down-up-thin";
export const id="dl_4eaade6a0c90481f8a9c";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-down-up/chevrons-down-up-thin.svg?v=284ccba74acb8e1a383afcaa27498d3b7b3d921130155bf3651132df27ebe82d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

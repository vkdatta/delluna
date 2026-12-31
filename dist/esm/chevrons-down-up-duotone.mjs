export const name="chevrons-down-up-duotone";
export const id="dl_d9f416cac3554d3aa023";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-down-up/chevrons-down-up-duotone.svg?v=c06e1f540d2a8e1e875dda868a873820255ab2805e7d52366aedf44e52e83b77",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

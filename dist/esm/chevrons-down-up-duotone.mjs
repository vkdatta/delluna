export const name="chevrons-down-up-duotone";
export const id="dl_d9f416cac3554d3aa023";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-down-up/chevrons-down-up-duotone.svg?v=86d28afc0186525442acddb396b3c139bad3e716b7338ad20f1c14a51af790ce",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

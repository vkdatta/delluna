export const name="chevrons-left-right-ellipsis-light";
export const id="dl_2a7c53c6351b40e6a002";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-left-right-ellipsis/chevrons-left-right-ellipsis-light.svg?v=484b72b491c1df637ef2a41be0238571c91c0f7a464426f61775ed01727955b7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

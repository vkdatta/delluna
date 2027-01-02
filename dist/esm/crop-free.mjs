export const name="crop-free";
export const id="dl_d1f642d842765577ea1e";
export const url=new URL("../icons/media/image-editing/crop-free/crop-free.svg?v=5629c0ce6f688b967b33547982164b5a98e633b28e072a5ea0a36020b396913b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

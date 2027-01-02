export const name="format-image-back";
export const id="dl_5a568e1e85b4a11a2245";
export const url=new URL("../icons/text-editing/formatting/format-image-back/format-image-back.svg?v=02a6537913da5e45d032d2b93f503026f80848a9fd1d4b3dac32ca0d1fa8a4f2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

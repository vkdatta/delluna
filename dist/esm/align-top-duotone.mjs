export const name="align-top-duotone";
export const id="dl_beff6c4e3f7446c5a1a2";
export const url=new URL("../icons/ui/alignment-distribution/align-top/align-top-duotone.svg?v=3ec4310b5394ff591eea499064ca0264d85efbda7415181733a4ef6f76b654d0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

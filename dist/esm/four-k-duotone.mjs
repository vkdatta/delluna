export const name="four-k-duotone";
export const id="dl_978458b1576946b3bcb2";
export const url=new URL("../icons/media/video-cinema/four-k/four-k-duotone.svg?v=49683f3e52122455af867a7f7040fcb50970337c1443e0547db57f82dd203f1e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

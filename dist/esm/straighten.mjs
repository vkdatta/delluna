export const name="straighten";
export const id="dl_fe7c67478de4405da191";
export const url=new URL("../icons/tools-energy/hand-tools/straighten/straighten.svg?v=e55418b3d01b95470f6b8a6663dfc95ecb037935c845136bc1ab4e3fee14241e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

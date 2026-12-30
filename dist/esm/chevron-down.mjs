export const name="chevron-down";
export const id="dl_f924df015f37487cadaa";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-down/chevron-down.svg?v=e83ed45ba1e43d54cc5a966b3d6fe05c67d387e02f4efa650049d23fdcaedb39",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="list-chevrons-down-up-light";
export const id="dl_e99f5f063d5d46d59887";
export const url=new URL("../icons/delluna-arrows-chevrons/list-chevrons-down-up/list-chevrons-down-up-light.svg?v=4757bdc3fe173ac343a671cea5ab2f4ec3fb2a0ddea707cb776c653dfb1f0737",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

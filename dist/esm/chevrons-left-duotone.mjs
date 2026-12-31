export const name="chevrons-left-duotone";
export const id="dl_b5771f789345415fad55";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-left/chevrons-left-duotone.svg?v=8eca5143b4df0a422708de4f1345c4623849ca4879a4bd34dd14f30b47e767b5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

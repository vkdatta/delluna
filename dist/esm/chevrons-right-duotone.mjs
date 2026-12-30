export const name="chevrons-right-duotone";
export const id="dl_2f2d3c7073bb40dbb9c5";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-right/chevrons-right-duotone.svg?v=a12d18ef1d01cf99ff39857a559f4b39e3496fb2f0ee2814edb14784d8b0c52b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

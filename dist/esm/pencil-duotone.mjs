export const name="pencil-duotone";
export const id="dl_980d334e7f1649669721";
export const url=new URL("../icons/drawing-design/drawing-tools/pencil/pencil-duotone.svg?v=98d18d7c189b0a8911d5605d7bf50e807b0e4174d605fda265977b014b7f843a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

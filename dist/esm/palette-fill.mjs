export const name="palette-fill";
export const id="dl_0eb76826866044a097b7";
export const url=new URL("../icons/drawing-design/drawing-tools/palette/palette-fill.svg?v=c8f6bdc5d4ddff5ad039a926e13efe7ceb92f5a57e6a755df516ca05deadba53",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="sticker-fill";
export const id="dl_f241a7c78f34229b5aa8";
export const url=new URL("../icons/drawing-design/drawing-tools/sticker/sticker-fill.svg?v=7b82c8037cc61e8c740821df59bb1df622ad83435f251383974e6c04285e83bb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

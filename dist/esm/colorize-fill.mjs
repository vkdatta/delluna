export const name="colorize-fill";
export const id="dl_a5089fbd6a2566e73a80";
export const url=new URL("../icons/drawing-design/drawing-tools/colorize/colorize-fill.svg?v=cb2160553b2503ea8eab7fd6e0ca85a0cb7de38cabc02ad9e4512fb4e4d90cca",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

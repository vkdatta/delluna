export const name="eyedropper-sample-light";
export const id="dl_9fc75366a5094f8baa34";
export const url=new URL("../icons/drawing-design/drawing-tools/eyedropper-sample/eyedropper-sample-light.svg?v=37a97e0106a013427087866d49cdfc91ee1a6cee372ec46920ed5345a9041437",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="layer-arrow-up";
export const id="dl_129cd195f0c140b8acd9";
export const url=new URL("../icons/arrows/straight/layer-arrow-up/layer-arrow-up.svg?v=3b7512a0d158d837849059aad932b66d760ab1afc93ae92d67707e6fd444a381",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

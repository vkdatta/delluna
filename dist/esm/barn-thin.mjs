export const name="barn-thin";
export const id="dl_a05e681f349d4fa6aed4";
export const url=new URL("../icons/nature/plants-trees/barn/barn-thin.svg?v=2bec6c3c1bc79435aeea40b0b0c5306c4ad9807707629e1a8fa2547e2fe807af",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

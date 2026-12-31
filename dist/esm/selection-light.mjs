export const name="selection-light";
export const id="dl_a8c5bbc681e97add692e";
export const url=new URL("../icons/ui/selection-controls/selection/selection-light.svg?v=1fe0dafaf760216348c4fa941aeca30ea7f039d87ecdedbc8b0016429d4dcfb9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

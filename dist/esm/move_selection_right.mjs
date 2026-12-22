export const name="move_selection_right";
export const id="dl_300bc841374b07a19ed0";
export const url=new URL("../icons/arrows/move-resize/move_selection_right/move_selection_right.svg?v=00c65160e52d822c4c6f087c3d03097ea6405f406e3d671aa99e30dc60d005f8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="move-selection-up";
export const id="dl_74fb0611d8f55d6b21e9";
export const url=new URL("../icons/arrows/move-resize/move-selection-up/move-selection-up.svg?v=63bcab16cdb497e740b7f651007cc28229e7bd8ae065c5c6c0091252441fce66",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

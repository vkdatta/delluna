export const name="chevrons-up-bold";
export const id="dl_2fe2317b90c14d139cd5";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-up/chevrons-up-bold.svg?v=13c43cb5c5b4399abc097f961182643401163c297baf0d38d7c53fdad71ab89d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

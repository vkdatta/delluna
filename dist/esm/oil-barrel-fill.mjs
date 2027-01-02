export const name="oil-barrel-fill";
export const id="dl_ab4e177dd0d8093c94e5";
export const url=new URL("../icons/tools-energy/hand-tools/oil-barrel/oil-barrel-fill.svg?v=9432dca357ce9550bdef5f6a1de45a4cd2ed10d73462a56060c659c5d31221de",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

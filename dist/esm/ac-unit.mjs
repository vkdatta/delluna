export const name="ac-unit";
export const id="dl_42604bb3d6774922b371";
export const url=new URL("../icons/icons-all/ac-unit/ac-unit.svg?v=930221afceb7bdcfb1c95b4e33225d8c0e9ab22b49dacf6c7e0fe21c87c50bd9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

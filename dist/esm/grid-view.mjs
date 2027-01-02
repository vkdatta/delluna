export const name="grid-view";
export const id="dl_6bcf59b2d6ae0f480317";
export const url=new URL("../icons/text-editing/tables/grid-view/grid-view.svg?v=49e52fafcfe01a5f859466c1e6c4ce1c0c1e70fac2f307a910c577c57c3975ef",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

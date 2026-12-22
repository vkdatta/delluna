export const name="grid-view";
export const id="dl_6bcf59b2d6ae0f480317";
export const url=new URL("../icons/text-editing/tables/grid-view/grid-view.svg?v=3c1f77dc444610b16aa83140a3a7f82ebc6b2128692e08a596dab25fcafee17f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

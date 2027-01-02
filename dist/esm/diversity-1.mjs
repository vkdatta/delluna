export const name="diversity-1";
export const id="dl_5d405944890e08c5c932";
export const url=new URL("../icons/people/groups-community/diversity-1/diversity-1.svg?v=cc1d17ec9a27100d2f7e66d9428e97e51c6b5745b9f13bbf51e3e70a4f3e83fb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

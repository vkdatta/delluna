export const name="more-down-fill";
export const id="dl_4bd4668801d4da1009a5";
export const url=new URL("../icons/ui/menus-navigation/more-down/more-down-fill.svg?v=86e88cf92f9ad255d1bb874d3f813e52a78fd936e68aea3eabd3ec27e51172b7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

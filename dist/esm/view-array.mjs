export const name="view-array";
export const id="dl_ddf9ed382ed886f45430";
export const url=new URL("../icons/ui/layout-panels/view-array/view-array.svg?v=14d31690f7f8e76aef3a54c76f717695dee22c74a3b14e5157338ed2883bab54",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

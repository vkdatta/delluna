export const name="compass-rose-fill";
export const id="dl_750a1e88a3384851864c";
export const url=new URL("../icons/maps-places/navigation-compass/compass-rose/compass-rose-fill.svg?v=9f72e2783ed06c0cab42351d99a83d397019a89bd389ee1e75af11b6443fa9cf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

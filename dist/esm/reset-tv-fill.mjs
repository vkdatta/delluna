export const name="reset-tv-fill";
export const id="dl_13c2a41db43eb3b4b770";
export const url=new URL("../icons/media/video-cinema/reset-tv/reset-tv-fill.svg?v=5158cd9465111ed9ce8e9c9baf238e5eaaf2e2a6497d6a34456d28851a658947",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

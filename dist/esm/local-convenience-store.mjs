export const name="local-convenience-store";
export const id="dl_f4336fab708325bc8390";
export const url=new URL("../icons/maps-places/buildings/local-convenience-store/local-convenience-store.svg?v=11309caeeaecbfae0cc77ae2fa4c41d2ad21b42c40fb72b15f0437ffdc32bebc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

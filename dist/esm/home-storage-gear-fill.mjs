export const name="home-storage-gear-fill";
export const id="dl_630eff4574734321128e";
export const url=new URL("../icons/maps-places/homes-houses/home-storage-gear/home-storage-gear-fill.svg?v=d8b191611337e402ae89b6f4cb9312183382b44e53c7f7fb371189942c9bc5c3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

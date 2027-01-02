export const name="home-storage";
export const id="dl_6912b57c0e6bc9110a07";
export const url=new URL("../icons/maps-places/homes-houses/home-storage/home-storage.svg?v=a1e0c53dc3193acf2c5ee6bebc9f7761247021f527bedcc0e6c29f921a44960e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

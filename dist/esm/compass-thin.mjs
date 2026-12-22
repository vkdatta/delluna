export const name="compass-thin";
export const id="dl_017729f9b50745b3b068";
export const url=new URL("../icons/maps-places/navigation-compass/compass/compass-thin.svg?v=5c1340914fe8554c3b4df40249a392b00e4da7fae52bbacc6e7aac4d234550af",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

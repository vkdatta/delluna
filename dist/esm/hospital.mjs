export const name="hospital";
export const id="dl_6dfea996b55b4fafba07";
export const url=new URL("../icons/maps-places/buildings/hospital/hospital.svg?v=b9e6f3413047e88d1362b5878dec76b9b1808b1a26253cbb7bd76ff69b74f326",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="directions_alt";
export const id="dl_5169e57b001c93a87b8e";
export const url=new URL("../icons/maps-places/navigation-compass/directions_alt/directions_alt.svg?v=6c0bddf66a8707a1c5610138c5fa039517178f4ba46027af730d18a14c941ce5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

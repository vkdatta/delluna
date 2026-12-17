export const name="home-fill";
export const id="dl_841e9bb32ef28b563e99";
export const url=new URL("../icons/maps-places/homes-houses/home/home-fill.svg?v=d979b84b0808d7d6384089416a639f67971ca6c2909ef07039a65d53368813ad",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

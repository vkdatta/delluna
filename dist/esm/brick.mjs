export const name="brick";
export const id="dl_e32d1a41fec92c477e18";
export const url=new URL("../icons/maps-places/buildings/brick/brick.svg?v=96008811979e6bf5da7be51886fa8c5e05a5ffb97d5e7e896ead376d51869a2f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

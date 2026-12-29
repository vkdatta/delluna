export const name="airline-seat-legroom-reduced-light";
export const id="dl_2d876e1cdae744bdb8f6";
export const url=new URL("../icons/icons/airline-seat-legroom-reduced/airline-seat-legroom-reduced-light.svg?v=38c5c546bcaea8468e1305deb2a97b4b1b7cbcdf4eb7cd5b7240af759763333b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

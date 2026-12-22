export const name="moped_package-fill";
export const id="dl_608fcf74f0ba3bfb1dbc";
export const url=new URL("../icons/transport/cars-road/moped_package/moped_package-fill.svg?v=8270d866b10a0a688006de46e06e9db2ee043c5780b3df75e444c9dfd93c7051",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

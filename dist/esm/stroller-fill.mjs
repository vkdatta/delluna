export const name="stroller-fill";
export const id="dl_69d88a38d4eadf2a41a9";
export const url=new URL("../icons/transport/cars-road/stroller/stroller-fill.svg?v=d61ef9dcba3e652d79236e6c180acba9756bcb2eeacb04ed06c40ad40d72dbd4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

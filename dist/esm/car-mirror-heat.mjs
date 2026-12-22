export const name="car-mirror-heat";
export const id="dl_3b00b455b3980757f1b2";
export const url=new URL("../icons/transport/cars-road/car-mirror-heat/car-mirror-heat.svg?v=3a511784b27fcfce9457023bf06104345c806d9b90be68ca6f407dbae695c7cb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

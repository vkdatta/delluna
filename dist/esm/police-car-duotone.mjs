export const name="police-car-duotone";
export const id="dl_a386123b5105470ba2a4";
export const url=new URL("../icons/transport/cars-road/police-car/police-car-duotone.svg?v=4f1ce062eb309180abe6c22eca0e39481cec788ac67969d99fd110552d79319c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

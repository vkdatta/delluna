export const name="engine-thin";
export const id="dl_a9a490150f194727b7c2";
export const url=new URL("../icons/transport/cars-road/engine/engine-thin.svg?v=7d858334f4c0bfbc8b270f2bc3b08d39625a8e0f54083b6e884ef9391d94eca0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

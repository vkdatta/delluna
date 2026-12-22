export const name="bus";
export const id="dl_345d053e01c344e4871a";
export const url=new URL("../icons/transport/cars-road/bus/bus.svg?v=6f070310a28c2187e1d6ed18bcbfd9cba5c31a5736382c5b199295ae7641bd56",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

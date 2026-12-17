export const name="square-m";
export const id="dl_355018d9bc06426fb063";
export const url=new URL("../icons/shapes/basic-shapes/square-m/square-m.svg?v=b586186cc3970c0ad082b2c99e3f22920ef2c074b0f8d2a08fdc4f60639a8c65",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

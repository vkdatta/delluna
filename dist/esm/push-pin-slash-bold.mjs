export const name="push-pin-slash-bold";
export const id="dl_26335b4423584d8c88e0";
export const url=new URL("../icons/maps-places/locations-pins/push-pin-slash/push-pin-slash-bold.svg?v=7b78269efd0a4c3e360463c51da2aafa78a3b8cac2652e0b64e7852a2b3d7952",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

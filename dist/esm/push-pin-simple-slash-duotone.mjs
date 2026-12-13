export const name="push-pin-simple-slash-duotone";
export const id="dl_6e66ebdb8915419787c2";
export const url=new URL("../icons/maps-places/locations-pins/push-pin-simple-slash/push-pin-simple-slash-duotone.svg?v=3ae9707eda0238a6eca8d2cc8e0c5eca801394a3b87bf96c99ff992939a2ac4c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

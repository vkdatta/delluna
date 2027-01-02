export const name="home-and-garden-fill";
export const id="dl_51bcfe4b89064b8e4f8c";
export const url=new URL("../icons/maps-places/homes-houses/home-and-garden/home-and-garden-fill.svg?v=cd3d76867b7f44d5f26e36d8ee56d6938f488129bde82685d9ce5d823eeabea7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

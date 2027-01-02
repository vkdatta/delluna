export const name="cameraswitch-fill";
export const id="dl_3a4de6f78a95bdc704d4";
export const url=new URL("../icons/media/photography-camera/cameraswitch/cameraswitch-fill.svg?v=0aa9ffc51eb03db3ddf504b7297cf384e5832762883faf16dba94e3eb2b5c2df",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="photo-camera";
export const id="dl_7ca60b064f09abd4d9ab";
export const url=new URL("../icons/media/photography-camera/photo-camera/photo-camera.svg?v=5fe1ed0eabb60930a51fd6ad746770278bc6c08bc5a551ab1873f3455582c118",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

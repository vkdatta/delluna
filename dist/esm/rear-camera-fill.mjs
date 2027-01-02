export const name="rear-camera-fill";
export const id="dl_2dbacb5ab75f82373aba";
export const url=new URL("../icons/media/photography-camera/rear-camera/rear-camera-fill.svg?v=afbc43516cde77864f9956bb14032180f316da2c89394930ffdf741a50889fb0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

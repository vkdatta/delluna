export const name="control-camera";
export const id="dl_02b396a6e435c49adc94";
export const url=new URL("../icons/media/photography-camera/control-camera/control-camera.svg?v=5ba95cd76871d36649ac8761bb71c71c1087c995b464cf0d1af07bce89f45641",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

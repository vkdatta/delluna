export const name="motion-photos-on";
export const id="dl_e81ce792a5d5956d33fa";
export const url=new URL("../icons/media/images-gallery/motion-photos-on/motion-photos-on.svg?v=d4a4313c953d75fc360ca4d37cbf5bee2ed67cfb303e2550ae52bb34cd471549",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

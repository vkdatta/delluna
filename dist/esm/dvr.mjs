export const name="dvr";
export const id="dl_8522c2375fdcccaba0dd";
export const url=new URL("../icons/media/video-cinema/dvr/dvr.svg?v=3159619b94e0e0af0409198c779ebe41e13bb3df0c996e2f9074b7b2dcba06af",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="cube-transparent";
export const id="dl_a4a5980ab15b429b9901";
export const url=new URL("../icons/shapes/basic-shapes/cube-transparent/cube-transparent.svg?v=aedfb617558bf0c648e867706789fc658707c1ab096a037b44d6cacd0752979d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

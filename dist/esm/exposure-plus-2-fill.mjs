export const name="exposure-plus-2-fill";
export const id="dl_2b11e170ef41087070a8";
export const url=new URL("../icons/media/image-editing/exposure-plus-2/exposure-plus-2-fill.svg?v=09362f8a2fa4a040f93f34e62c324d131d1d7b5f62e570cb9978b89fbccf8082",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

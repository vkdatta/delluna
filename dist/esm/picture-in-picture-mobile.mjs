export const name="picture-in-picture-mobile";
export const id="dl_87ab43c8a22df657d51d";
export const url=new URL("../icons/media/images-gallery/picture-in-picture-mobile/picture-in-picture-mobile.svg?v=ba958ae7eb1801d5a65eb265db76a4720b9589717e56e83992d95c11f9cc326a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

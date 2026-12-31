export const name="smiley-sticker-bold";
export const id="dl_5e1e8ea95d6495fc4129";
export const url=new URL("../icons/people/faces-emotions/smiley-sticker/smiley-sticker-bold.svg?v=e247fc272a7fa53c6fb4afaa7ff9c29a1a228d911e0a9f3d6a38c2c44aa18cea",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

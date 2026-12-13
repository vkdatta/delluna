export const name="trending-down";
export const id="dl_05a3fe073cd847e19cf9";
export const url=new URL("../icons/arrows/trends/trending-down/trending-down.svg?v=f70edc6fb8c74f2b26fb8d9463c21bf88c0842b1f00cd780288514354747d70e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

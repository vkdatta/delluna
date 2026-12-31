export const name="sticker-add";
export const id="dl_e5d1ab343df3e33a0125";
export const url=new URL("../icons/math/operators/sticker-add/sticker-add.svg?v=3cba19e85a7ab86601d8b596b8a83926ffa93cd01dbff85cf98d1098367e87d0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

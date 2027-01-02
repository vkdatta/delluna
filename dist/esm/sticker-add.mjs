export const name="sticker-add";
export const id="dl_e5d1ab343df3e33a0125";
export const url=new URL("../icons/math/operators/sticker-add/sticker-add.svg?v=1d231888ee456f8e5a6276454241dc826b72bc83e11eaaa81f594756e6567df4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

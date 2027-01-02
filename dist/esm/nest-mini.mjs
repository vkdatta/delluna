export const name="nest-mini";
export const id="dl_186bef3f05bccc661ca5";
export const url=new URL("../icons/smart-home/nest-devices/nest-mini/nest-mini.svg?v=1f463bf4f49d1a5ae88493f47487b221abffa7b206031572f50bb8b7dccbec04",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

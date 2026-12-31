export const name="a-arrow-down-light";
export const id="dl_c38b7c9b783549eca664";
export const url=new URL("../icons/arrows/straight/a-arrow-down/a-arrow-down-light.svg?v=c37d1d968e88523e1cc22bcac33e96d2ff5b3b31e306bc90fa8c8d44d0d377fd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="a-arrow-up-fill";
export const id="dl_be7bf9cadb15471f8799";
export const url=new URL("../icons/arrows/straight/a-arrow-up/a-arrow-up-fill.svg?v=5857c1ff4c433b2b7d328831b2fcd5c891dd387e0aa0f0a3f75e17de0359f574",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

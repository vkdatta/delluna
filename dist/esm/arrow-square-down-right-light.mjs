export const name="arrow-square-down-right-light";
export const id="dl_d56e67b0f7d6483eacad";
export const url=new URL("../icons/arrows/in-circle-square/arrow-square-down-right/arrow-square-down-right-light.svg?v=e56c6aaecf86058b1e41418cccda909b2820f275c4be2c039f340dca631800df",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

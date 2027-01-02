export const name="maximize-fill";
export const id="dl_7819f414ce2f8bdbcab5";
export const url=new URL("../icons/arrows/expand-collapse/maximize/maximize-fill.svg?v=1d334b85189a310fdef0e7004751b06e6a2d25015a1186c95c3a63252d73c6f9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

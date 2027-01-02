export const name="smiley-worried-fill";
export const id="dl_67a567cd30c81063f73a";
export const url=new URL("../icons/people/faces-emotions/smiley-worried/smiley-worried-fill.svg?v=8f4076c83e7b0ebba90fd15577ad542cec9a3c32c0f7382acb17763859712359",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

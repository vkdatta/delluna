export const name="landscape-fill";
export const id="dl_2354f20f26db5122670f";
export const url=new URL("../icons/nature/space-landscape-fire/landscape/landscape-fill.svg?v=db297c9db2f7616775ad8aaa2f3d805b65c6abca96603b2d62c4937dfa19a07c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="line-start-diamond";
export const id="dl_7258e00a219071d295f5";
export const url=new URL("../icons/shapes/lines-dots-patterns/line-start-diamond/line-start-diamond.svg?v=7bbcf5586def02dd9cc7279c43fc6d642cf2b49dda127e88ed93c9c85dce9c2d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

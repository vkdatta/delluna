export const name="go-to-line-fill";
export const id="dl_08141a0efc0fc7960535";
export const url=new URL("../icons/shapes/lines-dots-patterns/go-to-line/go-to-line-fill.svg?v=0bb8c80373bfe2e4181eab01048b5e25ecee15bbc185b059a6a60587dc3f66a8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

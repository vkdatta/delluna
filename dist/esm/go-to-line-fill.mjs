export const name="go-to-line-fill";
export const id="dl_08141a0efc0fc7960535";
export const url=new URL("../icons/shapes/lines-dots-patterns/go-to-line/go-to-line-fill.svg?v=5294bfc0fdd9933f97c9c2fdb48c7d011939befe1db8f48b39f03f655fe80cc0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

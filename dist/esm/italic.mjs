export const name="italic";
export const id="dl_566c884ca6534c8183c5";
export const url=new URL("../icons/text-editing/formatting/italic/italic.svg?v=e131f7e1e38fb90947a801e15350db98ed26ef75539efe4a1e506a14bafb3b8a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

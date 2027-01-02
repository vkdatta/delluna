export const name="design-services";
export const id="dl_49ce30301943569cf8a9";
export const url=new URL("../icons/drawing-design/drawing-tools/design-services/design-services.svg?v=be7a56ba5da30b50d9ec323e12e0899ea3be1e82631918a625a6168ffda4a3ba",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

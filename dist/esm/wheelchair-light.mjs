export const name="wheelchair-light";
export const id="dl_6931f64a5ddcb97fb027";
export const url=new URL("../icons/people/accessibility/wheelchair/wheelchair-light.svg?v=5927387fad797126297fcada94017d6bafcfc97f86f849dcd847ed8302e0eae4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

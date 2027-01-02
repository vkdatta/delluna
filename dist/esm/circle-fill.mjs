export const name="circle-fill";
export const id="dl_e4a0b280f9e94f119c6a";
export const url=new URL("../icons/shapes/basic-shapes/circle/circle-fill.svg?v=196c9eaad1db595b456841b93a407f932b281d5ba9f1038c03a93a3a6969cb12",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

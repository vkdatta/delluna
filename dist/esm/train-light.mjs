export const name="train-light";
export const id="dl_98fc897790632c4e2e29";
export const url=new URL("../icons/transport/public-transit/train/train-light.svg?v=2911cba18e611d9265d4f0ba8d3d6c57faea7120efaaab400455ad2098a176df",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

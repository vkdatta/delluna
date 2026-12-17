export const name="drone-duotone";
export const id="dl_a6cb7e654ef1471080bd";
export const url=new URL("../icons/transport/air-sea/drone/drone-duotone.svg?v=6aae3dd05e3953548f7a59ae68e4854955c76b63ea65d2d5018450f9f0f062d3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

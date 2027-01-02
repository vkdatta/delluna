export const name="bubble";
export const id="dl_7769e02745e99a51b685";
export const url=new URL("../icons/data-charts/charts/bubble/bubble.svg?v=cdb913c1a93c821c8ac6ee84b863561bdbb1fe26c235fad73eadfb32cd1f2a45",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

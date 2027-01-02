export const name="spoke-fill";
export const id="dl_b52d95ba5a03e6653a7c";
export const url=new URL("../icons/ui/layout-panels/spoke/spoke-fill.svg?v=b5b20c0d128d21076911d914b7d8ae68b5da82a96f1e8ba57645d4abc66cb050",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

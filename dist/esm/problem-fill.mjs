export const name="problem-fill";
export const id="dl_d9ed9e6a9cb845392bc4";
export const url=new URL("../icons/ui/status-alerts/problem/problem-fill.svg?v=2f441e34dc3b4e069bbc5a854e1c5a679c8aadf48470863fa7ad2f591a7aedf9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

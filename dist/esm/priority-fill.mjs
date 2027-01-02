export const name="priority-fill";
export const id="dl_b2d7e6e8344a1749f40c";
export const url=new URL("../icons/ui/status-alerts/priority/priority-fill.svg?v=d08879c4b1fbbed3f48916f63781ddd4af9071bfb1cfe634f4693f19d34355be",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

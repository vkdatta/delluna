export const name="local-florist-fill";
export const id="dl_eae94091b48f3f8d7963";
export const url=new URL("../icons/nature/plants-trees/local-florist/local-florist-fill.svg?v=6513285ed111c51bde645aab5c379427e31c3ea84dcbec2d41292d356a847e28",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

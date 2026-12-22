export const name="hand-grabbing-duotone";
export const id="dl_f5aac34ba3e94b6cb1a4";
export const url=new URL("../icons/people/hands-gestures/hand-grabbing/hand-grabbing-duotone.svg?v=3e287c1e1302da7b60dc7be5a400f040832af413ed6347c58a2fc197e20ca3af",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

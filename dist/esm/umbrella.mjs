export const name="umbrella";
export const id="dl_267cc0ff6bca438eb6ef";
export const url=new URL("../icons/nature/weather/umbrella/umbrella.svg?v=85baf7954846d6750811a2633d6116a195e0cfecfc529477e07485ba4c84897a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

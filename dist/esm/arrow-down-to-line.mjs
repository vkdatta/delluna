export const name="arrow-down-to-line";
export const id="dl_b67871f543934956a771";
export const url=new URL("../icons/arrows/straight/arrow-down-to-line/arrow-down-to-line.svg?v=fae86b3d3ea142e0e619d659b86ff3c2e67e5b093bf3b8614e2a05cb52a44ae3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

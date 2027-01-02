export const name="merge-fill";
export const id="dl_d3aec463adefe0bc5643";
export const url=new URL("../icons/development/version-control/merge/merge-fill.svg?v=6a933fbe2226202686fa1fbcf1c3a43a44f3822dd97ab1a60f4a7a2f586619cf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

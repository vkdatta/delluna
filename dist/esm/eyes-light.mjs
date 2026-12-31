export const name="eyes-light";
export const id="dl_ec0d968ba0394c6bbc49";
export const url=new URL("../icons/ui/visibility/eyes/eyes-light.svg?v=98409dbb4e9b8efd79cbc4819a1872bffdc5c1a3608b4e903866801e2bca4c6a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="arrow-elbow-right-up-duotone";
export const id="dl_447c8d4f9e68438494c8";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-right-up/arrow-elbow-right-up-duotone.svg?v=1e9dd211a00847161c532d4c02dc7d98db6d93598132d3e1bca3d5222d181509",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

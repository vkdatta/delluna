export const name="chevron-line-up";
export const id="dl_fe9a9ddee6c14ab19fc6";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-line-up/chevron-line-up.svg?v=63ea6d3c248b82bb126c7ef9611e22b698eadd8645678cc74ef8824067f75bf2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

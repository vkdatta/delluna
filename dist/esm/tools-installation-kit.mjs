export const name="tools-installation-kit";
export const id="dl_2f8fd1a085386e6113c1";
export const url=new URL("../icons/tools-energy/hand-tools/tools-installation-kit/tools-installation-kit.svg?v=382e3b15c66ffbb71f33f33ed69cd8d4dc26485011f1c719521e53e5d14669fc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

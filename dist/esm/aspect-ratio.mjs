export const name="aspect-ratio";
export const id="dl_281cc5e030b590cb5381";
export const url=new URL("../icons/ui/layout-panels/aspect-ratio/aspect-ratio.svg?v=1162cd9008f5a9e4c202a8e2d2c2f3fc123031f8f5cbd5b186fc9ce99c159fd8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

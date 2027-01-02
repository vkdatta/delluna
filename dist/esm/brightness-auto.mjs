export const name="brightness-auto";
export const id="dl_2772a8797b61bfdc4f61";
export const url=new URL("../icons/ui/display-theme/brightness-auto/brightness-auto.svg?v=b58ba07f0890bb5b042bfd8f9d84f83cb87b94aade3d4d053c10f0de1529736c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

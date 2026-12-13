export const name="cloud-x-duotone";
export const id="dl_59cebec58fa34b229881";
export const url=new URL("../icons/files-storage/cloud/cloud-x/cloud-x-duotone.svg?v=3c473b0f880a20e0ca1a9ca00e03a6ef9970c78dd4c8438927e325f1c1e18c08",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

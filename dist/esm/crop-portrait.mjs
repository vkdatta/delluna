export const name="crop-portrait";
export const id="dl_32f7a364ac5eb217ed25";
export const url=new URL("../icons/media/image-editing/crop-portrait/crop-portrait.svg?v=d64f903ddc2ec9e2e032ac3ed8b466a4249dbee468a98faa0359d4f744dc10f0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

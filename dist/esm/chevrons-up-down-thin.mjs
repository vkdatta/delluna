export const name="chevrons-up-down-thin";
export const id="dl_7d96381fafcf44c9acc3";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-up-down/chevrons-up-down-thin.svg?v=7b59ffcb61dc42b7e9c4e6595bb6cd1719ea6c656332f09182f7689d95257af8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

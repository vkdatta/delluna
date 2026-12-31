export const name="chevrons-left-right-light";
export const id="dl_f23b5d15b1dd4882a073";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-left-right/chevrons-left-right-light.svg?v=a73ab2d92d5cba8f9b8fad943f03efd24c2ef4a668955b110c5a0ad8d73ea173",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

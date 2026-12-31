export const name="dot-chevron-thin";
export const id="dl_ea54424196a34b0d8bb1";
export const url=new URL("../icons/delluna-arrows-chevrons/dot-chevron/dot-chevron-thin.svg?v=970fa8be93f2d73d06870788e113718b804055d548e94830e694aa1ba626f147",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

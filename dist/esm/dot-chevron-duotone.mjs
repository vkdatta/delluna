export const name="dot-chevron-duotone";
export const id="dl_62282b5efa7043488464";
export const url=new URL("../icons/delluna-arrows-chevrons/dot-chevron/dot-chevron-duotone.svg?v=e943e82b54723eec388845c4b52bd852cc2b5e1904977ae52f15d75de53e3f52",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

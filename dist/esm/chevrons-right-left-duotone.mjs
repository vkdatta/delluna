export const name="chevrons-right-left-duotone";
export const id="dl_c8e48f5d723f48b09a99";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-right-left/chevrons-right-left-duotone.svg?v=552fa917b984efac7e6682fc030d51a73a1efd2bd8c446f454e73dfd127dbfae",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

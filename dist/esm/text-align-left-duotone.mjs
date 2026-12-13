export const name="text-align-left-duotone";
export const id="dl_183d34a17d945672646d";
export const url=new URL("../icons/text-editing/alignment/text-align-left/text-align-left-duotone.svg?v=4fd761e965bf7aa91f40e26dd4ac5b829c4fd5a8b8e57c20f877eee6954cfa04",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

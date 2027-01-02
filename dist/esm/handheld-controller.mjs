export const name="handheld-controller";
export const id="dl_7f9f53c14ec52da11eff";
export const url=new URL("../icons/leisure/games-toys/handheld-controller/handheld-controller.svg?v=7c34de3863673b9cc9e046a441eaa440b892ddfc6892f8db6e870e664d89dbbd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

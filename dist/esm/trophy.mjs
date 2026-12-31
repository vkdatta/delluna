export const name="trophy";
export const id="dl_e12fd020672a410288a9";
export const url=new URL("../icons/leisure/sports/trophy/trophy.svg?v=748de2509923eac444baabd34c5a110221db807f712dd7ff0bc61375e847352b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

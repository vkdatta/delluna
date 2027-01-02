export const name="lens-concave";
export const id="dl_63295e824dd24597bafb";
export const url=new URL("../icons/media/photography-camera/lens-concave/lens-concave.svg?v=457b4c07b1cc7d2850f358aff0904f3a058b95935fccee367e34fd1948c5df2f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

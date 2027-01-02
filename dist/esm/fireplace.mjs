export const name="fireplace";
export const id="dl_170eac68c065658210cd";
export const url=new URL("../icons/nature/space-landscape-fire/fireplace/fireplace.svg?v=22fbb440c11fd79460fadf17ba881e4e570856a3be610af0c478fe2c0f7a7186",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="moving";
export const id="dl_6dd454dbe054b4d57bfc";
export const url=new URL("../icons/arrows/straight/moving/moving.svg?v=a8e7238740b3bb8e9f1f1dd4509a2167569750d1b552964ff4da435bec23d24d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

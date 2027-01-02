export const name="fire-hydrant";
export const id="dl_bd09fc0ee97d7d6e1172";
export const url=new URL("../icons/nature/space-landscape-fire/fire-hydrant/fire-hydrant.svg?v=d8af215742f7eabc7c335e29e45732f0cc3f4c6e4a704c12d1ba5a25e69a6bec",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

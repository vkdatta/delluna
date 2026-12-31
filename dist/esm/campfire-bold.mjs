export const name="campfire-bold";
export const id="dl_b653ed9af3ce4adbad60";
export const url=new URL("../icons/nature/space-landscape-fire/campfire/campfire-bold.svg?v=c7b93e696bded44c859aff8f01e3fc5ab2324daa5d6b97fea5d361e7f8047251",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

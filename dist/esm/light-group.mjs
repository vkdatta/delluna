export const name="light-group";
export const id="dl_c038e8b4ef8edafb3aa7";
export const url=new URL("../icons/people/groups-community/light-group/light-group.svg?v=78eb409b522a91e4434e9f2f66f658313527a9c7d8f14f127077b426273adb68",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

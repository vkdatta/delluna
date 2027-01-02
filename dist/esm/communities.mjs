export const name="communities";
export const id="dl_6e299d933d488cbfc9a3";
export const url=new URL("../icons/communication/chat-messages/communities/communities.svg?v=f7e92625bfa848b8899944ae19ec0e706c822383a8f998b09a871f01ef0f490b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

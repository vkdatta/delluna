export const name="share-network-thin";
export const id="dl_5545306ecea8036782ff";
export const url=new URL("../icons/communication/sharing-links/share-network/share-network-thin.svg?v=39bee5c08c847a7034288c9ee8ea1a65e61e0f1efc716811771e87c4b7e9f262",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

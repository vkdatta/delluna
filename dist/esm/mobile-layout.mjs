export const name="mobile-layout";
export const id="dl_9311888c3f6b1f6935f7";
export const url=new URL("../icons/mobile/phone/mobile-layout/mobile-layout.svg?v=4f875ccc57e86d20eb14a137ab8fed86cfc6012062c74152e8f3d7f683a07a85",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

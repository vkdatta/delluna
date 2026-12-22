export const name="ios-share-fill";
export const id="dl_a363611efecb177ce18a";
export const url=new URL("../icons/mobile/phone/ios-share/ios-share-fill.svg?v=09ff4dd166eb4a37efd93deb82ee170438d6c645d97debb144629d29a357dbe5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

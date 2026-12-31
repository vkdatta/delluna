export const name="flip-camera-ios-fill";
export const id="dl_cec84f3977c59a89531b";
export const url=new URL("../icons/media/photography-camera/flip-camera-ios/flip-camera-ios-fill.svg?v=49b7f14117ca12bb81958103b856a71ca6ce8e2cdd7b6670bef30615d39be10a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

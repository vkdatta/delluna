export const name="flip-camera-ios";
export const id="dl_f7bad43e065618ac1771";
export const url=new URL("../icons/media/photography-camera/flip-camera-ios/flip-camera-ios.svg?v=e5b6bec09b36066779b4e1f62463f403420380cbdb4b69c08a8f41d556b97d74",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

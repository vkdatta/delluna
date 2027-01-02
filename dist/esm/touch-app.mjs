export const name="touch-app";
export const id="dl_8f7788721d73d260ad43";
export const url=new URL("../icons/mobile/gestures-sensors/touch-app/touch-app.svg?v=c5ce07f804b068f8dfce7d75af737783e5e229b87ba5cebf268a82f61c912265",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

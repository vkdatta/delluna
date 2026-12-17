export const name="bell-simple-slash-thin";
export const id="dl_656fd5a4ca5c46a6bc1d";
export const url=new URL("../icons/ui/status-alerts/bell-simple-slash/bell-simple-slash-thin.svg?v=de32399e624e43ab6fddcc1293cdd1f3dfe695e563f00eb7b001d9561ffee643",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

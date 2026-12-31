export const name="paper-plane-tilt-thin";
export const id="dl_93dcd0ec15164cbc8b0e";
export const url=new URL("../icons/communication/sharing-links/paper-plane-tilt/paper-plane-tilt-thin.svg?v=5cc0608517413ba5644ae11369d00ad079adf2a07e352efefc12837464bad41d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

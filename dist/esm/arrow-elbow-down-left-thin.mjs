export const name="arrow-elbow-down-left-thin";
export const id="dl_3f6273d0f22d46d796cb";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-down-left/arrow-elbow-down-left-thin.svg?v=8b05d905ff2262ed51b365b06a57f03f0245ea70d8c7957f48987ac187c44286",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

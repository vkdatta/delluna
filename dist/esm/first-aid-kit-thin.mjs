export const name="first-aid-kit-thin";
export const id="dl_350c056971654f03a198";
export const url=new URL("../icons/health-medical/medical-care/first-aid-kit/first-aid-kit-thin.svg?v=0490c8e2f03ea43b43bc15d9129b86404bdaf6fb2d5da5acff6b61b12c5d7b7d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

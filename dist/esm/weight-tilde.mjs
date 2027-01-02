export const name="weight-tilde";
export const id="dl_ff2d82a28a904fd6ad01";
export const url=new URL("../icons/health-medical/fitness-wellness/weight-tilde/weight-tilde.svg?v=c933b458bc3ec802df92864dca9031f0895a3f29ab71896991ffc47782ab10bc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

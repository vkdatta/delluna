export const name="stethoscope-bold";
export const id="dl_3d8db5d3d7d83fa0f6e5";
export const url=new URL("../icons/health-medical/medical-care/stethoscope/stethoscope-bold.svg?v=a88e4f17f27653bbad2b2996e5e737624104b8e4f4e8252cc98312f6abc315d2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

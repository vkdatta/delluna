export const name="other-admission-fill";
export const id="dl_607467e473552e22f921";
export const url=new URL("../icons/health-medical/medical-care/other-admission/other-admission-fill.svg?v=e47e7e37a47cb8d434c6da3e16255b58a114c0f486519922f009b776e9fa88e6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

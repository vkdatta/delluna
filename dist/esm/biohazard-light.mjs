export const name="biohazard-light";
export const id="dl_68c30ce1274f4daca0b2";
export const url=new URL("../icons/health-medical/medical-care/biohazard/biohazard-light.svg?v=3bef44ffd2212e91d7e72b471a2651ca11d2c13784e4ccf6ef860a4d52887f07",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

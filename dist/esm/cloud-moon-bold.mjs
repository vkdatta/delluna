export const name="cloud-moon-bold";
export const id="dl_1c027bf3331a4d40b95a";
export const url=new URL("../icons/nature/weather/cloud-moon/cloud-moon-bold.svg?v=5740e795bae9e65d254fbd437b974edca8fa808a47b16719161f63807926a9c5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

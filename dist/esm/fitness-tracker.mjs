export const name="fitness-tracker";
export const id="dl_7c45d870239369aae854";
export const url=new URL("../icons/health-medical/fitness-wellness/fitness-tracker/fitness-tracker.svg?v=058448c5266528410d469a5335cd89dcb1cd1243efbd73331ddea1c7b025d93d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

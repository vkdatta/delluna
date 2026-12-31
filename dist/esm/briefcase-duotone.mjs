export const name="briefcase-duotone";
export const id="dl_7c5da54ec0ac41c097a3";
export const url=new URL("../icons/education-work/business-office/briefcase/briefcase-duotone.svg?v=6d64f87d3b91ce799edcfc5d7e3cf2d058234ac9f52a8f4883c7c29d6bc9069f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="brand-family-fill";
export const id="dl_93a084398863af7f27f5";
export const url=new URL("../icons/people/groups-community/brand-family/brand-family-fill.svg?v=cded6cab4a1d724a41d89b9f9c409f3a824136045f5b1d164884ec97b6d86576",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="family-restroom-fill";
export const id="dl_70189963a49245af284c";
export const url=new URL("../icons/people/groups-community/family-restroom/family-restroom-fill.svg?v=48a50b5a304c09fd341225e1969bbc6ac5a76c8afe5d945f9513e8c155630d96",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

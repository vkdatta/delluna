export const name="light-group-fill";
export const id="dl_2575aa8e1a1da725e4c9";
export const url=new URL("../icons/people/groups-community/light-group/light-group-fill.svg?v=526a92b565e0ef7f7549bf70bf20840a817224d8474575d303cf309063897f22",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

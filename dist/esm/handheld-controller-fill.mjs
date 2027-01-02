export const name="handheld-controller-fill";
export const id="dl_43434c4a3ae7c0790757";
export const url=new URL("../icons/leisure/games-toys/handheld-controller/handheld-controller-fill.svg?v=d87ce36fa3ead3c3fbf5858e0cdf5de72dd1011776a90e54506cfa04da7ea20b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

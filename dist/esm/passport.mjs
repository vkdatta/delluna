export const name="passport";
export const id="dl_4171adf583496134816b";
export const url=new URL("../icons/leisure/travel-hospitality/passport/passport.svg?v=239d60243439060f6d9dd296e2fb48638e2fff01c0dbc1f5c7f17f0418da494a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

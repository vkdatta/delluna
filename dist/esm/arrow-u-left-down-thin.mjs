export const name="arrow-u-left-down-thin";
export const id="dl_97b3154b3bd1496fbf33";
export const url=new URL("../icons/arrows/straight/arrow-u-left-down/arrow-u-left-down-thin.svg?v=e02f03a13f58dce800f2dd7f781381b25eff1708adf496927973228d359ca796",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="boxing-glove-thin";
export const id="dl_28bfe064fe4b44648c69";
export const url=new URL("../icons/leisure/sports/boxing-glove/boxing-glove-thin.svg?v=0bf09f4ed8539a6f50076907ec4cf300cec9fefddaa3700a8dc7aa88b6947392",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

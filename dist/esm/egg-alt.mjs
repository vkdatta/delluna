export const name="egg-alt";
export const id="dl_5859a940f8e6d962c0fb";
export const url=new URL("../icons/food-drink/food/egg-alt/egg-alt.svg?v=7e716d78a0ead058df26fbfae65edd081d4d703ecba445ba23187b30e8df1eb0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

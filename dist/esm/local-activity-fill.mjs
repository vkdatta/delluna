export const name="local-activity-fill";
export const id="dl_19f65c61433a8723ff25";
export const url=new URL("../icons/finance-commerce/shopping-retail/local-activity/local-activity-fill.svg?v=e9e9cc17fdd4c140eb7a85aca3a065797c3715668dc21f12a91e80c382d5c9cb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

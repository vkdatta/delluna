export const name="satellite-alt";
export const id="dl_21b5d16412ba3b3735be";
export const url=new URL("../icons/nature/space-landscape-fire/satellite-alt/satellite-alt.svg?v=424b6933d85dffd7585f98689c72c53d075d05362fc96d376e662c205e2bea1d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

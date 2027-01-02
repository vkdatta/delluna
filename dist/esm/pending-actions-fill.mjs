export const name="pending-actions-fill";
export const id="dl_9ee0d612163373e816e7";
export const url=new URL("../icons/ui/loading-progress/pending-actions/pending-actions-fill.svg?v=ace5dd0ee99619f5071c929688d51b0e54bc11809212d9b25ba7765bf23d877a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

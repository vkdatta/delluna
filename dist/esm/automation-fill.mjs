export const name="automation-fill";
export const id="dl_cc922b8209072f147088";
export const url=new URL("../icons/development/ai-robots/automation/automation-fill.svg?v=398134bba2047866533e742d43c72d4a26372f9940902acf9b63a18ffe2f1e38",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

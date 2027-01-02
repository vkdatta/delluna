export const name="sports-football";
export const id="dl_47967048d0d06422f5ed";
export const url=new URL("../icons/leisure/sports/sports-football/sports-football.svg?v=512008ec235fd1a30584dcbebc95be4433f8c7482e084b890c0d8a5e96ad4546",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

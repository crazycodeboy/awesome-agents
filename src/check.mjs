// Small RFC-style reader for pasted records. Reject malformed quotes and trailing junk.
function csvRows(source, limit=Infinity) {
  const rows=[]
  let row=[], value='', quoted=false, closed=false
  const text=source.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n')
  let end=text.length
  while(end>0 && text[end-1]==='\n')end--
  if(!end) return []
  for(let i=0;i<=end;i++) {
    const c=i===end?'\n':text[i]
    if (quoted) {
      if (c!=='"') value+=c
      else if (text[i+1]==='"'){value+='"';i++}
      else {quoted=false;closed=true}
    } else if (c===',' || c==='\n') {
      row.push(value)
      value=''; closed=false
      if(c==='\n'){
        rows.push(row)
        if(rows.length>=limit)return rows
        row=[]
      }
    } else if(closed) throw Error('character after quote')
    else if(c==='"') {
      if(value) throw Error('unquoted quote')
      quoted=true
    } else value+=c
  }
  if(quoted) throw Error('missing quote')
  return rows
}

function checkDigest(source, lang=0) {
  const t=(zh,en)=>lang?en:zh
  const rules={
    FERRY:['changed','H1','H3','G3'],
    PRINT:['corrected','S1','S3'],
    WALK:['new','S4'],
    FILM:['unknown','S2']
  }
  const known={FERRY:'H1 H3 G1 G3',PRINT:'S1 S3 G2 G4',WALK:'S4 G5',FILM:'S2'}
  if(source.length>100000) return [t('仅粘贴这次练习的小表。','Paste only the small exercise table.')]
  if(!source.trim()) return [t('先粘贴周报 CSV。','Paste the digest CSV first.')]
  if(/^[^\S\r\n\u2028\u2029]*[\x60~]{3}/m.test(source)) return [t('先去掉首尾的代码框标记，两行都删掉。','Remove both Markdown fence lines first.')]
  let rows
  try { rows=csvRows(source,11) }
  catch {return [t('引号不匹配，请检查 CSV。','Check the quoting of the CSV fields.')]}
  const header=rows.shift()
  if(header?.length!==7 || header.join(',')!=='id,status,before,after,scope,evidence,note')
    return [t('第一行应为 id,status,before,after,scope,evidence,note','First line should be id,status,before,after,scope,evidence,note')]
  const blank=value=>!value.replace(/[\s\p{Default_Ignorable_Code_Point}\p{Cc}]/gu,'')
  const seen=new Set()
  const errors=[]
  if(rows.length!==4) errors.push(t('表头下应为四行，重复转载和仅改写的 BIKE 不计入。','Expect four data rows. Exclude reposts and the reworded BIKE notice.'))
  for(const [i,row] of rows.slice(0,10).entries()) {
    const [id,status,before,after,scope,evidence,note]=row
    if(row.length!==7){errors.push(t('数据行 ','Data row ')+(i+1)+t(' 应有七列。',' needs seven fields.'));continue}
    if(!Object.hasOwn(rules,id)) {errors.push(t('检查活动代号，发现多余或未知活动。','Unexpected event ID. Check the event list.'));continue}
    if(seen.has(id)) errors.push(id+t(' 重复了。',' appears twice.'))
    seen.add(id)
    const [want,...refs]=rules[id]
    if(status!==want) errors.push(id+t(' 状态应为 ',' should have status ')+want)
    const actual=evidence.split('+').map(code=>code.trim())
    if(!refs.every(k=>actual.includes(k))||actual.some(k=>!known[id].split(' ').includes(k))||actual.length!==new Set(actual).size)
      errors.push(id+t(' 核对原文编号，至少应有 ',' needs valid references including ')+refs.join('+'))
    if(blank(scope) || (id!=='WALK'&&blank(before)) || (id!=='FILM'&&blank(after)))
      errors.push(id+t(' 缺少影响范围或变更值。',' is missing a value or scope.'))
  }
  for(const key of Object.keys(rules))if(!seen.has(key))errors.push(t('缺少 ','Missing ')+key)
  return errors
}

// Module exports
export {csvRows, checkDigest}

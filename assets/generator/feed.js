export const columns={
  Product:['headline','product','title','name','productname'],
  Price:['price','amount','cost'],
  Image:['productimage','image','imageurl','photo','imagelink','src'],
  Link:['url','link','producturl','destination','href'],
  Description:['description','copy','text','subtitle']
}

export function parseFeed(source){
  const text=source.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n')
  const header=text.split('\n',1)[0].replace(/"(?:[^"]|"")*"/g,'')
  const count=d=>header.split(d).length
  const sep=[',',';','\t','|'].sort((a,b)=>count(b)-count(a))[0]
  const rows=[]
  let row=[],field='',quoted=false,closed=false
  for(let i=0;i<=text.length;i++){
    const c=text[i]??'\n'
    if(quoted){
      if(c!=='"')field+=c
      else if(text[i+1]==='"'){field+='"';i++}
      else{quoted=false;closed=true}
    }else if(c===sep||c==='\n'){
      row.push(field.trim())
      field='';closed=false
      if(c==='\n'){
        if(row.some(Boolean))rows.push(row)
        row=[]
      }
    }else if(c==='"'&&!field.trim()&&!closed)quoted=true
    else if((closed&&c.trim())||c==='"')throw Error('Check CSV quotation marks.')
    else field+=c
  }
  if(quoted||rows.length<2)throw Error('Provide a header and at least one complete product row.')
  const names=rows.shift()
  if(names.length<4||names.some(n=>!n)||new Set(names).size!==names.length)
    throw Error('Use distinct column names for product, price, image and link.')
  const bad=rows.findIndex(r=>r.length!==names.length)
  if(bad>=0)throw Error('Wrong number of fields in product '+(bad+1)+'.')
  const mapping=Object.fromEntries(Object.entries(columns).map(([key,aliases])=>
    [key,names.findIndex(n=>aliases.includes(n.toLowerCase().replace(/[\s_-]/g,'')))]))
  return {names,rows,mapping}
}

export function products({rows,mapping}){
  const used=Object.values(mapping).filter(i=>i>=0)
  if(new Set(used).size!==used.length)throw Error('Use a different column for each field.')
  return rows.map((row,i)=>{
    const item={}
    for(const [key,index] of Object.entries(mapping)){
      item[key]=row[index]||''
      if(!item[key]&&key!=='Description')throw Error('Product '+(i+1)+' needs '+key.toLowerCase()+'.')
    }
    if(!/^https?:\/\//i.test(item.Link)||!URL.canParse(item.Link))
      throw Error('Product '+(i+1)+' needs an HTTP or HTTPS link.')
    if(item.Price.length>24)throw Error('Shorten the price for product '+(i+1)+'.')
    return item
  })
}

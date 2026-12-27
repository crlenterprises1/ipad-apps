/* Online storage: Cloud Firestore over plain web requests. The project name is not a secret; the records are encrypted. */
var PROJECT='';
function fireStore(project){var root='projects/'+project+'/databases/(default)/documents/st/',api='https://firestore.googleapis.com/v1/';
  function req(m,u,body,cb){var x=new XMLHttpRequest(),over=false;function fin(e,j){if(!over){over=true;cb(e,j);}}
    x.open(m,u===':batchGet'?api+root.slice(0,-4)+u:api+root+u,true);x.timeout=20000;x.ontimeout=x.onerror=function(){fin('net');};
    x.onload=function(){var j=null;try{j=JSON.parse(x.responseText);}catch(e){}var st=j&&j.error&&j.error.status;
      if(x.status===200)fin(j?null:'net',j);else if(x.status===404&&st==='NOT_FOUND')fin('none');else if(x.status===409||st==='FAILED_PRECONDITION'||st==='ABORTED'||st==='ALREADY_EXISTS')fin('conflict');else if(x.status===429)fin('full');else if(x.status===403)fin('denied');else fin('net');};
    if(body)x.setRequestHeader('Content-Type','application/json');x.send(body||null);}
  return {get:function(r,s,cb){req('POST',':batchGet',JSON.stringify({documents:[root+r+'/s/'+s]}),cb0(cb));},
    put:function(r,s,b,v,cb){req('PATCH',r+'/s/'+s+'?'+(v?'currentDocument.updateTime='+encodeURIComponent(v):'currentDocument.exists=false'),JSON.stringify({fields:{b:{stringValue:b}}}),function(e){cb(e==='none'?'conflict':e);});},
    del:function(r,s,cb){req('DELETE',r+'/s/'+s,null,function(e){cb(e==='none'?null:e);});}};
  /* reads use POST so an old Safari never answers from its cache */
  function cb0(cb){return function(e,j){if(e)return cb(e);j=j[0]||{};if(j.missing)return cb(null,null);j=j.found||{};if(!j.fields||!j.fields.b)return cb('net');cb(null,{b:j.fields.b.stringValue,v:j.updateTime});};}}
if(PROJECT)STORE=fireStore(PROJECT);

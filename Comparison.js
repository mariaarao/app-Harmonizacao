import React,{useState,useRef} from 'react'
import {View,Text,TextInput,Pressable,Image,Platform} from 'react-native'
const green='#123733',sand='#ebc99d'
const labels=['Nome da clínica','Nome do cirurgião-dentista','CRO do profissional com UF (ex. SP 12345)','Registro da clínica com UF (opcional)','Telefone da clínica (opcional)']
async function download(photos,lines,ref){
 if(Platform.OS!=='web'){
 const {captureRef}=require('react-native-view-shot')
 const sharing=require('expo-sharing')
 const uri=await captureRef(ref,{format:'png',width:1600,height:1200})
 await sharing.shareAsync(uri,{mimeType:'image/png',UTI:'public.png'})
 return
 }
 const canvas=document.createElement('canvas')
 canvas.width=1600;canvas.height=1200
 const c=canvas.getContext('2d')
 c.fillStyle=green;c.fillRect(0,0,1600,1200)
 function label(text,x,y,size,color='#fff',max=1490){
 c.fillStyle=color;c.font='600 '+size+'px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText(text,x,y,max)
 }
 label(lines[0],800,65,54)
 const imgs=await Promise.all(photos.map(async src=>{let im=new window.Image();im.src=src;await new Promise((resolve,reject)=>{im.onload=resolve;im.onerror=reject;if(im.complete&&im.naturalWidth)resolve()});return im}))
 imgs.forEach((im,i)=>{
 const x=36+i*772,k=Math.min(756/im.width,760/im.height)
 c.fillStyle='#091a19';c.fillRect(x,134,756,760)
 c.drawImage(im,x+(756-im.width*k)/2,134+(760-im.height*k)/2,im.width*k,im.height*k)
 label(i?'DEPOIS':'ANTES',x+378,940,34,sand)
 })
 label(lines[1],800,1015,39)
 label(lines[2],800,1082,32)
 label(lines[3],800,1150,26,sand)
 const a=document.createElement('a');a.href=canvas.toDataURL('image/png');a.download='Comparativo-clinico.png';a.click()
}
export default function Comparison({photos,info,update,edit,nav}){
 const ref=useRef(null),[width,W]=useState(320),[error,E]=useState(''),[loaded,L]=useState({})
 const [clinic,doc,cro,reg,tel]=info.map(t=>t.trim())
 const lines=[clinic||'Nome da clínica',(doc||'Profissional')+'   •   CRO '+(cro.replace(/^CRO[ -]*/i,'')||'UF / número'),[reg&&'Registro da clínica '+reg,tel].filter(Boolean).join('    •    '),'DEMONSTRAÇÃO   •   USO INTERNO   •   NÃO PUBLICAR']
 const s=width/1600
 const txt=(value,h,size,color='white')=><Text numberOfLines={1} adjustsFontSizeToFit allowFontScaling={false} style={{height:h*s,lineHeight:h*s,textAlign:'center',fontSize:Math.min(size,2400/Math.max(1,value.length))*s,fontWeight:'600',color}}>{value}</Text>
 const ready=clinic&&doc&&/\d/.test(cro)&&/[a-z]{2}/i.test(cro.replace(/^CRO/i,''))&&photos.every((v,i)=>loaded[i]===v)
 return <View style={{backgroundColor:'white',padding:16,borderRadius:18,gap:10}}>
 <Text style={{color:green,fontWeight:'600',fontSize:20}}>{edit?'Identificação da clínica':'Antes e depois'}</Text>
 <Text style={{color:green}}>O modelo usa as fotos completas, sem guias ou máscara. A identificação vale para todos os projetos desta sessão.</Text>
 {edit&&labels.map((v,i)=><View key={v}><Text style={{color:green,marginBottom:4}}>{v}</Text><TextInput accessibilityLabel={v} style={{borderWidth:1,borderColor:'#cedbd6',borderRadius:10,padding:10,fontSize:16,color:green}} maxLength={[50,48,20,24,22][i]} value={info[i]} onChangeText={t=>update(info.map((a,j)=>j===i?t:a))}/></View>)}
 <View style={{flexDirection:'row',flexWrap:'wrap',gap:8}}>{(edit?[5]:[1,6]).map(i=><Pressable key={i} accessibilityRole="button" onPress={()=>nav(i)} style={{backgroundColor:'#e9f1ed',padding:12,borderRadius:10}}><Text style={{color:green,fontWeight:'600'}}>{i===5?'Ver montagem →':i===1?'Trocar fotos':'Editar identificação'}</Text></Pressable>)}</View>
 {!edit&& (photos.every(Boolean)?<>
 <View onLayout={e=>W(e.nativeEvent.layout.width)} style={{width:'100%',maxWidth:800,alignSelf:'center'}}>
 <View ref={ref} collapsable={false} style={{backgroundColor:green,height:1200*s,paddingHorizontal:36*s}}>
 {txt(lines[0],134,54)}
 <View style={{flexDirection:'row',gap:16*s}}>{photos.map((uri,i)=><View key={i} style={{width:756*s}}>
 <Image source={{uri}} resizeMode="contain" fadeDuration={0} onLoad={()=>L(old=>({...old,[i]:uri}))} onError={()=>E('Erro na leitura. Selecione outra foto.')} style={{width:756*s,height:760*s,backgroundColor:'#091a19'}}/>
 {txt(i?'DEPOIS':'ANTES',90,34,sand)}</View>)}</View>
 {txt(lines[1],76,39)}{txt(lines[2],60,32)}{txt(lines[3],80,26,sand)}
 </View></View>
 {!ready&&<Text>Confira as fotos e preencha clínica, profissional e CRO com UF e número.</Text>}
 <Pressable accessibilityRole="button" disabled={!ready} onPress={async()=>{E('');try{await download(photos,lines,ref);E(Platform.OS==="web"?"PNG gerado. Confira os downloads.":"Exportação encerrada.")}catch{E('Falha ao exportar. Verifique as fotos e o acesso aos arquivos.')}}} style={{backgroundColor:green,opacity:ready?1:.42,padding:15,borderRadius:12}}><Text style={{color:'white',textAlign:'center'}}>Salvar comparativo em PNG</Text></Pressable>
 {!!error&&<Text>{error}</Text>}
 </>:<Text>Adicione as duas fotos em “Trocar fotos” para gerar a montagem automaticamente.</Text>)}
 </View>
}

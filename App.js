import demo from './demo'
import Comparison from './Comparison'
import React,{useState} from 'react'
import {View as V,Text,Pressable as P,TextInput,ScrollView,Image,useWindowDimensions,Platform} from 'react-native'
import Svg,{Path,Circle,Ellipse,G,Line,Defs,ClipPath,Rect} from 'react-native-svg'
import * as Picker from 'expo-image-picker'
const ink='#193e39',gold='#edbe87',muted='#55736d',row={flexDirection:'row',alignItems:'center',flexWrap:'wrap',gap:8},card={backgroundColor:'white',padding:18,borderRadius:20,gap:13},field={borderWidth:1,borderColor:'#cedbd6',borderRadius:10,padding:12,color:ink,fontSize:16}
const regions=['Mandíbula D','Mandíbula E','Malar D','Malar E','Olheira D','Olheira E','Nariz','Mento','Lábio superior D','Lábio superior E','Lábio inferior D','Lábio inferior E','Testa','Glabela','Têmpora D','Têmpora E','Face completa']
const coords=[[78,288],[222,288],[66,204],[234,204],[102,180],[198,180],[150,212],[150,321],[131,250],[169,250],[131,271],[169,271],[150,88],[150,132],[48,130],[252,130],[150,365]]
const procedures=['Ácido hialurônico','Toxina botulínica','Bioestimulador de colágeno','Fio filler','Laser • qualidade da pele','Top Model Look','Avaliação']
const questions=['Já realizou procedimentos estéticos faciais?','Já teve reação a preenchimentos ou toxina?','Tem alergias a medicamentos ou anestésicos?','Usa medicamentos ou suplementos?','Tem alteração de coagulação?','Tem doença autoimune ou imunossupressão?','Apresenta infecção ou lesão de pele?','Tem histórico de herpes?','Está gestante ou amamentando?','Realizou ou planeja tratamento odontológico recente?']
const fresh=name=>({name,photos:[null,null],points:coords,items:[],answers:{},notes:'',goal:''})
function T({children,size=15,color=ink,bold=false}){return <Text style={{color,fontSize:size,fontWeight:bold?'600':'400',lineHeight:size*1.35}}>{children}</Text>}
function B({children,on,go}){return <P accessibilityRole="button" onPress={go} style={({pressed})=>({backgroundColor:on?ink:'#edf3ef',paddingHorizontal:13,paddingVertical:11,borderRadius:12,opacity:pressed?.65:1})}><T bold size={14} color={on?'white':ink}>{children}</T></P>}
function Face({level=0}){
return <G fill="none" stroke="#e9c9ab" strokeWidth="1.6" strokeLinecap="round">
<Path fill="#745c50" fillOpacity=".44" d="M150 33 C39 28 25 112 49 221 Q57 282 124 334 Q150 351 176 334 Q243 282 251 221 C275 112 261 28 150 33Z"/>
{[0,1].map(i=><G key={i} transform={i?'translate(300 0) scale(-1 1)':'translate(0 0)'}>
<Path d="M45 190 Q20 146 34 211 Q40 236 51 231 M46 145 Q70 111 132 138 Q127 126 86 123 Q64 122 46 145 M65 155 Q95 131 126 160 Q93 173 65 155 M72 158 L60 150 M87 177 Q103 181 119 173 M137 159 Q138 185 128 204 Q124 215 139 214 M105 309 Q114 352 76 377 M49 139 Q54 70 99 65 Q136 65 150 51"/>
<Circle cx="96" cy="155" r="8" fill="#d5b28e"/><Circle cx="96" cy="155" r="4" fill="#233632"/>
</G>)}
<Path d="M139 216 Q150 224 161 216"/>
<G transform={'translate(150 259) scale('+(1+level*.05)+' '+(1+level*.32)+') translate(-150 -259)'}>
<Path fill="#b87470" d="M109 258 Q135 243 150 250 Q165 243 191 258 Q150 286 109 258Z"/><Path d="M109 258 Q132 256 150 260 Q168 256 191 258"/>
</G></G>}
function Board({photo,grid,level,points,idx,tap,shade,zoom=1,clip='mask'}){
const width=React.useRef(0);return <V style={{backgroundColor:'#102c2b',borderRadius:18,overflow:'hidden',aspectRatio:300/380,width:'100%'}} onStartShouldSetResponder={()=>!!tap} onResponderRelease={e=>{if(tap)tap(e.nativeEvent.locationX,e.nativeEvent.locationY,width.current) }} onLayout={e=>{if(tap)width.current=e.nativeEvent.layout.width}}>
{photo&&<Image source={{uri:photo}} resizeMode="cover" style={{position:'absolute',width:'100%',height:'100%',transform:[{scale:zoom}]}}/>}
<V pointerEvents="none" style={{flex:1}}><Svg width="100%" height="100%" viewBox="0 0 300 380">
{!photo&&<Face level={level}/>}
{photo&&shade&&<Path fill="#05090b" fillRule="evenodd" d="M0 0H300V380H0Z M150 17 A118 169 0 1 0 150 355 A118 169 0 1 0 150 17"/>}
{grid&&<G stroke="#bceadf" opacity=".65" strokeDasharray="4 5"><Line x1="150" y1="0" x2="150" y2="380"/>{[155,213,259,305].map(y=><Line key={y} x1="0" y1={y} x2="300" y2={y}/>)}</G>}
{points&&points.map(([x,y],i)=>i===idx||i===(idx^1)&&[0,1,2,3,4,5,8,9,10,11,14,15].includes(idx)?<G key={i}><Circle cx={x} cy={y} r="11" stroke={gold} fill={gold} fillOpacity={idx===i?.35:.05}/><Circle cx={x} cy={y} r="4" fill={idx===i?gold:'white'}/></G>:null)}
</Svg></V></V>}
export default function App(){
const [info,update]=useState(['Clínica Aurora','Dra. Helena Prado','SP 00000','SP 0000','(11) 0000-0000'])
const wide=useWindowDimensions().width>=780
const [list,L]=useState([{...fresh('Lia • Exemplo'),photos:demo,goal:'Estudo do contorno labial'}]),[id,I]=useState(0),[page,A]=useState(5),[idx,R]=useState(0),[proc,F]=useState(0),[amount,M]=useState(''),[grid,H]=useState(true),[shade,S]=useState(false),[level,U]=useState(1),[error,E]=useState(''),[name,N]=useState('')
const p=list[id],set=o=>L(old=>old.map((v,i)=>i===id?{...v,...o,...((o.answers||o.items||o.photos||o.goal!==undefined||o.points)?{docs:{}}:{})}:v))
const choose=i=>{I(i);M('');R(0);E('');A(0)}
async function pick(j,camera){
try{
E('')
if(camera&&Platform.OS!=='web'&&!(await Picker.requestCameraPermissionsAsync()).granted)return E('Permita o acesso à câmera nas configurações.')
const result=await (camera?Picker.launchCameraAsync:Picker.launchImageLibraryAsync)({quality:.85,mediaTypes:['images']})
if(!result.canceled){set({photos:p.photos.map((v,k)=>k===j?result.assets[0].uri:v),...(j===0?{points:coords}:{})});if(j===1&&p.photos[0])A(5)}
}catch{E('Não foi possível abrir a câmera ou o arquivo. Tente importar uma foto.')}
}
const move=(x,y,w)=>{if(w)set({points:p.points.map((v,i)=>i===idx?[x*300/w,y*300/w]:v)})}
const unit=['mL','U','mL','fios','','',''][proc]
const controls=<V style={row}><B on={grid} go={()=>H(!grid)}>Guias de simetria</B><B on={shade} go={()=>S(!shade)}>Fundo escuro</B></V>
const tabs=['Mapa facial','Antes e depois','Simulação','Anamnese','Projetos','Comparativo','Clínica','Documentos']
const panel={flexDirection:wide?'row':'column',gap:16,alignItems:'flex-start'},col={...card,...(wide?{flex:1}:{width:'100%'})}
return <ScrollView style={{backgroundColor:'#f3f5f1'}} contentContainerStyle={{paddingTop:Platform.OS==='web'?24:58,paddingBottom:70}}>
<V style={{maxWidth:1110,width:'100%',alignSelf:'center',paddingHorizontal:wide?28:13,gap:16}}>
<V style={{...row,justifyContent:'space-between'}}><T size={26} bold>◈  Á U R E A</T><B go={()=>A(4)}>{p.name}  ▾</B></V>
<T size={13} color={muted}>Ambiente de teste • Imagens de exemplo geradas por IA. Use apenas dados fictícios. Recarregar reinicia a sessão.</T>
<V style={row}>{[5,1,6,0,2,3,7,4].map(i=><B key={tabs[i]} on={page===i} go={()=>{A(i);E('')}}>{tabs[i]}</B>)}</V>
{!!error&&<T color="#a53220">{error}</T>}
{page===0&&<V style={panel}><V style={col}>
<V style={{...row,justifyContent:'space-between'}}><T size={20} bold>{regions[idx]}</T><B go={()=>A(1)}>+ Foto inicial</B></V>
<Board grid={grid} shade={shade} photo={p.photos[0]} points={p.points} idx={idx} tap={move}/>
{controls}<T size={13} color={muted}>Toque para mover o ponto dourado. D e E indicam os lados do paciente em foto frontal sem espelhamento. Confira a orientação. Os pontos identificam regiões, sem indicar locais de aplicação.</T>
</V><V style={col}><T bold size={20}>Planejamento individual</T>
<TextInput style={field} placeholder="Objetivo do projeto" value={p.goal} onChangeText={goal=>set({goal})}/>
<T bold>01   Região</T><V style={row}>{regions.map((r,i)=><B key={r} on={i===idx} go={()=>{R(i);M('')}}>{r}</B>)}</V>
<T bold>02   Procedimento em avaliação</T><V style={row}>{procedures.map((r,i)=><B key={r} on={proc===i} go={()=>{F(i);M('')}}>{r}</B>)}</V>
{!!unit&&<TextInput style={field} keyboardType="decimal-pad" placeholder={'Quantidade opcional definida pelo profissional ('+unit+')'} value={amount} onChangeText={M}/>}
<B on go={()=>{if(amount&&(!/^\d+([.,]\d+)?$/.test(amount)||Number(amount.replace(',','.'))<=0||proc===3&&!/^\d+$/.test(amount)))return E('Confira a quantidade informada.');set({items:[...p.items,[regions[idx],procedures[proc],amount?amount+' '+unit:''].filter(Boolean).join(' • ')]});M('');E('')}}>Adicionar ao projeto</B>
{p.items.map((v,i)=><V key={i} style={row}><T>{v}</T><B go={()=>set({items:p.items.filter((_,j)=>j!==i)})}>Remover</B></V>)}
</V></V>}
{page===1&&<><T>Use a mesma distância, luz e expressão. Centralize o rosto e alinhe os olhos à primeira guia. A máscara oval apenas escurece as bordas.</T>{controls}<V style={panel}>{['Antes','Depois'].map((t,i)=><V key={t} style={col}><T bold size={20}>{t}{!p.photos[i]?' • sem foto':''}</T><Board grid={grid} photo={p.photos[i]} shade={shade}/><V style={row}><B on go={()=>pick(i,true)}>Câmera</B><B go={()=>pick(i,false)}>Importar</B>{!!p.photos[i]&&<B go={()=>set({photos:p.photos.map((v,k)=>k===i?null:v)})}>Limpar</B>}</V></V>)}</V><V style={row}><B go={()=>set({photos:demo,points:coords})}>Usar fotos de exemplo</B><B on go={()=>A(5)}>Ver comparativo →</B></V></>}
{(page===5||page===6)&&<Comparison key={id} photos={p.photos} info={info} update={update} edit={page===6} nav={A}/>}
{page===7&&<V style={card}><T size={22} bold>Documentos • {p.name}</T><T>Teste de fluxo. Nenhuma assinatura é coletada. As escolhas não autorizam procedimentos ou publicação.</T>
{['Anamnese','Consentimento esclarecido','Autorização do procedimento','Publicação de imagens'].map((title,j)=><V key={title} style={{gap:10,paddingVertical:12,borderTopWidth:1,borderColor:'#dde6df'}}><T bold>{title}</T>
<T size={14} color={muted}>{[Object.keys(p.answers).length+' de 10 respostas', 'Revisar objetivos, alternativas, riscos e dúvidas com o profissional.',p.items.join(' • ')||'Adicione um procedimento no mapa.', 'Opcional • O comparativo continua restrito ao teste.'][j]}</T>
{(j===0&&Object.keys(p.answers).length<10)||(j===2&&!p.items.length)?<B go={()=>A(j===0?3:0)}>Completar dados</B>:<V style={row}>{['Pendente',j===3?'Simular autorização':'Simular confirmação','Recusar'].map((x,k)=><B key={x} on={(p.docs?.[j]||0)===k} go={()=>set({docs:{...p.docs,[j]:k}})}>{x}</B>)}</V>}</V>)}</V>}
{page===2&&<><T bold size={21}>Estudo de contorno labial</T><T>Ilustração genérica sem equivalência em mL. Não prevê o resultado de um procedimento.</T><V style={row}>{['Original','Sutil','Marcado'].map((v,i)=><B key={v} on={level===i} go={()=>U(i)}>{v}</B>)}</V><V style={{flexDirection:'row',gap:8}}>{[0,level].map((l,i)=><V key={i} style={{flex:1}}><Board level={l}/></V>)}</V></>}
{page===3&&<V style={card}><T bold size={21}>Anamnese • {Object.keys(p.answers).length} de {questions.length}</T><T>Roteiro demonstrativo. Requer revisão clínica e não determina elegibilidade.</T>{questions.map((q,i)=><V key={q} style={{gap:9,borderTopWidth:1,borderColor:'#dde6df',paddingTop:12}}><T>{q}</T><V style={row}>{['Sim','Não','Não sei'].map(a=><B key={a} on={p.answers[i]===a} go={()=>set({answers:{...p.answers,[i]:a}})}>{a}</B>)}</V></V>)}</V>}
{page===4&&<V style={card}><T size={21} bold>Projetos por paciente</T>{list.map((v,i)=><B key={i} on={i===id} go={()=>choose(i)}>{v.name}  •  {v.items.length} registros</B>)}<TextInput placeholder="Código fictício do novo paciente" style={field} value={name} onChangeText={N}/><B on go={()=>{if(!name.trim()||list.some(v=>v.name===name.trim()))return E('Use um código novo.');L([...list,fresh(name.trim())]);choose(list.length);N('')}}>Criar projeto</B></V>}
<V style={card}><T bold>Observações • {p.name}</T><TextInput style={[field,{minHeight:75}]} multiline value={p.notes} placeholder="Assimetria observada, histórico e pontos a revisar" onChangeText={notes=>set({notes})}/></V>
</V></ScrollView>}



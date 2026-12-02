
import React, {useState} from 'react';
import {SafeAreaView,View,Text,TextInput,TouchableOpacity,ScrollView,StatusBar,Switch,Alert} from 'react-native';
import {Ionicons} from '@expo/vector-icons';

const blue='#087CCB', navy='#12344B', bg='#F1F7FB', muted='#7890A1', line='#E2EDF4', green='#20B77A', orange='#F5A623', red='#EF5963';

const seed=[
{id:1,name:'Piscina Residencial',type:'Piscina',address:'Rua das Palmeiras, 240 - Jardim',status:'Adequado',ph:'7,3',cl:'1,8'},
{id:2,name:'Caixa-d’água Principal',type:'Caixa',address:'Residência • Cobertura',status:'Atenção',ph:'7,0',cl:'0,7'},
{id:3,name:'Piscina do Condomínio',type:'Piscina',address:'Área comum • Área externa',status:'Crítico',ph:'8,3',cl:'0,4'},
{id:4,name:'Cisterna Jardim',type:'Cisterna',address:'Cisterna • Bloco B',status:'Adequado',ph:'7,4',cl:'1,4'}
];

const seedAlerts=[
{id:1,title:'Cloro muito baixo: 0,4 ppm',desc:'Piscina do Condomínio • Verifique a dosagem e realize nova medição.',level:'Crítico',done:false},
{id:2,title:'pH elevado: 8,2',desc:'Piscina do Condomínio • Ajuste o pH gradualmente e verifique novamente em 30 minutos.',level:'Atenção',done:false},
{id:3,title:'Sem medição há 7 dias',desc:'Caixa-d’água Principal • Programe uma nova medição.',level:'Atenção',done:false}
];

const tabs=[
['home','Início','home-outline'],
['places','Locais','location-outline'],
['history','Histórico','time-outline'],
['alerts','Alertas','notifications-outline'],
['profile','Perfil','person-outline']
];

function I({n,size=18,color=muted}) {
  return <Ionicons name={n} size={size} color={color}/>;
}

function Button({title,onPress,outline=false,icon}) {
  return (
    <TouchableOpacity onPress={onPress} style={{
      backgroundColor:outline?'white':blue,
      borderWidth:outline?1:0,
      borderColor:line,
      borderRadius:11,
      padding:13,
      alignItems:'center',
      flexDirection:'row',
      justifyContent:'center',
      gap:7,
      marginTop:7
    }}>
      {icon&&<I n={icon} color={outline?blue:'white'}/>}
      <Text style={{color:outline?blue:'white',fontWeight:'800'}}>{title}</Text>
    </TouchableOpacity>
  );
}

function Input({label,placeholder,value,onChangeText,secure,keyboardType,multi}) {
  return (
    <View style={{marginBottom:11}}>
      {label&&<Text style={{fontSize:11,fontWeight:'800',color:navy,marginBottom:5}}>{label}</Text>}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#9BAFBD"
        secureTextEntry={secure}
        keyboardType={keyboardType}
        multiline={multi}
        style={{
          backgroundColor:'white',
          borderWidth:1,
          borderColor:line,
          borderRadius:10,
          paddingHorizontal:12,
          paddingVertical:11,
          color:navy,
          minHeight:multi?75:42,
          textAlignVertical:multi?'top':'center'
        }}
      />
    </View>
  );
}

function Card({children,style}) {
  return (
    <View style={[{
      backgroundColor:'white',
      borderRadius:15,
      padding:13,
      marginBottom:11,
      borderWidth:1,
      borderColor:'#EAF1F5'
    },style]}>
      {children}
    </View>
  );
}

function Tag({v}) {
  let color=v==='Crítico'?red:v==='Atenção'?orange:green;
  return (
    <View style={{backgroundColor:color+'20',paddingHorizontal:9,paddingVertical:4,borderRadius:20}}>
      <Text style={{color,fontSize:10,fontWeight:'800'}}>{v}</Text>
    </View>
  );
}

// Gráfico feito apenas com componentes nativos do React Native.
function Chart({h=100}) {
  const bars=[35,55,43,72,50,82,62,90,67,76,58,85];
  return (
    <View style={{height:h,flexDirection:'row',alignItems:'flex-end',justifyContent:'space-around',paddingHorizontal:5,paddingTop:8}}>
      {bars.map((v,i)=>(
        <View key={i} style={{
          width:9,
          height:`${v}%`,
          backgroundColor:blue,
          opacity:0.45+(i/bars.length)*0.5,
          borderRadius:5
        }}/>
      ))}
    </View>
  );
}

function Metric({label,value,unit}) {
  return (
    <View style={{flex:1,backgroundColor:'#F7FBFD',padding:10,borderRadius:11,marginRight:7}}>
      <Text style={{color:muted,fontSize:11}}>{label}</Text>
      <Text style={{fontSize:21,fontWeight:'900',color:navy,marginTop:4}}>
        {value}<Text style={{fontSize:11,color:muted}}> {unit}</Text>
      </Text>
    </View>
  );
}

export default function App() {
  const [screen,S]=useState('welcome');
  const [tab,T]=useState('home');
  const [role,R]=useState('user');

  const [places,P]=useState(seed);
  const [alerts,A]=useState(seedAlerts);
  const [selected,Sel]=useState(seed[0]);

  const [email,E]=useState('');
  const [password,Pass]=useState('');
  const [fullName,N]=useState('Mariana Costa');
  const [search,Q]=useState('');
  const [filter,F]=useState('Todos');

  const [placeForm,PF]=useState({name:'',type:'Piscina',address:'',capacity:'25.000'});
  const [measure,M]=useState({ph:'7,3',cl:'1,8',notes:''});
  const [params,SP]=useState({ph:true,cl:true,notify:true,phMin:'6,8',phMax:'7,6',clMin:'1,0',clMax:'3,0'});
  const [report,SR]=useState('Resumo mensal - Novembro');
  const [toast,ST]=useState('');

  // Estados das novas telas do perfil
  const [security,setSecurity]=useState({current:'',next:'',confirm:''});
  const [notifications,setNotifications]=useState({alerts:true,measurements:true,reminders:true,email:false});
  const [darkMode,setDarkMode]=useState(false);
  const [plan,setPlan]=useState('Profissional');
  const [support,setSupport]=useState({subject:'',message:''});

  const note=(s)=>{
    ST(s);
    setTimeout(()=>ST(''),2200);
  };

  const go=(s)=>{S(s)};
  const open=(s)=>{T(s);S(s)};

  const addPlace=()=>{
    if(!placeForm.name.trim()){
      note('Informe o nome do local.');
      return;
    }
    const p={
      id:Date.now(),
      name:placeForm.name,
      type:placeForm.type,
      address:placeForm.address||'Endereço não informado',
      status:'Adequado',
      ph:'7,2',
      cl:'1,2'
    };
    P([p,...places]);
    Sel(p);
    PF({name:'',type:'Piscina',address:'',capacity:'25.000'});
    note('Local cadastrado!');
    open('places');
  };

  const saveMeasure=()=>{
    const ph=parseFloat(measure.ph.replace(',','.'));
    const cl=parseFloat(measure.cl.replace(',','.'));
    const st=ph>7.8||cl<.8?'Atenção':'Adequado';
    const next=places.map(p=>p.id===selected.id?{...p,ph:measure.ph,cl:measure.cl,status:st}:p);
    P(next);
    Sel(next.find(p=>p.id===selected.id));
    note('Medição salva no histórico!');
    open('history');
  };

  const saveSecurity=()=>{
    if(!security.current||!security.next||!security.confirm){
      note('Preencha todos os campos de senha.');
      return;
    }
    if(security.current!==password){
      note('A senha atual está incorreta.');
      return;
    }
    if(security.next.length<8){
      note('A nova senha deve ter pelo menos 8 caracteres.');
      return;
    }
    if(security.next!==security.confirm){
      note('A confirmação da senha não confere.');
      return;
    }
    Pass(security.next);
    setSecurity({current:'',next:'',confirm:''});
    note('Senha atualizada com sucesso!');
  };

  const saveSupport=()=>{
    if(!support.subject.trim()||!support.message.trim()){
      note('Preencha o assunto e a mensagem.');
      return;
    }
    setSupport({subject:'',message:''});
    note('Solicitação registrada no protótipo!');
  };

  const visible=places.filter(p=>
    (p.name.toLowerCase().includes(search.toLowerCase())||
    p.address.toLowerCase().includes(search.toLowerCase()))&&
    (filter==='Todos'||p.status===filter)
  );

  const nav=()=>(
    <View style={{height:62,backgroundColor:'white',borderTopWidth:1,borderColor:line,flexDirection:'row',justifyContent:'space-around',alignItems:'center'}}>
      {tabs.map(([id,label,ic])=>(
        <TouchableOpacity key={id} onPress={()=>open(id)} style={{alignItems:'center',gap:3}}>
          <I n={ic} size={20} color={tab===id?blue:muted}/>
          <Text style={{fontSize:9,color:tab===id?blue:muted,fontWeight:tab===id?'800':'500'}}>{label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  const adminNav=()=>(
    <View style={{height:62,backgroundColor:'#082E48',flexDirection:'row',justifyContent:'space-around',alignItems:'center'}}>
      {[
        ['admin','grid-outline','Visão geral'],
        ['users','people-outline','Usuários'],
        ['adminPlaces','location-outline','Locais'],
        ['adminAlerts','alert-circle-outline','Alertas'],
        ['parameters','options-outline','Parâmetros']
      ].map(([id,ic,l])=>(
        <TouchableOpacity key={id} onPress={()=>go(id)} style={{alignItems:'center',gap:3}}>
          <I n={ic} color={screen===id?'#51C5F3':'#A8C1D0'}/>
          <Text style={{fontSize:8,color:screen===id?'#51C5F3':'#A8C1D0'}}>{l}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  const shell=(content,admin=false)=>(
    <SafeAreaView style={{flex:1,backgroundColor:darkMode?'#102B3A':bg}}>
      <StatusBar
        barStyle={darkMode?'light-content':admin?'light-content':'dark-content'}
        backgroundColor={darkMode?'#102B3A':admin?'#082E48':bg}
      />
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{padding:16,paddingBottom:30}}>
        {content}
      </ScrollView>
      {admin?adminNav():nav()}
      {toast!==''&&(
        <View style={{position:'absolute',bottom:75,alignSelf:'center',backgroundColor:'#17364B',padding:12,borderRadius:20,flexDirection:'row',gap:7}}>
          <I n="checkmark-circle" color="white"/>
          <Text style={{color:'white',fontWeight:'700'}}>{toast}</Text>
        </View>
      )}
    </SafeAreaView>
  );

  const header=(title,sub,right)=>(
    <View style={{flexDirection:'row',alignItems:'center',marginBottom:15}}>
      <View style={{flex:1}}>
        <Text style={{fontSize:22,fontWeight:'900',color:navy}}>{title}</Text>
        {sub&&<Text style={{fontSize:11,color:muted,marginTop:3}}>{sub}</Text>}
      </View>
      {right}
    </View>
  );

  const titleLine=(t,action,fn)=>(
    <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginBottom:9}}>
      <Text style={{fontSize:14,fontWeight:'900',color:navy}}>{t}</Text>
      {action&&<TouchableOpacity onPress={fn}><Text style={{fontSize:11,color:blue,fontWeight:'800'}}>{action}</Text></TouchableOpacity>}
    </View>
  );

  const placeRow=(p)=>(
    <TouchableOpacity key={p.id} onPress={()=>{Sel(p);go('placeDetail')}}>
      <Card>
        <View style={{flexDirection:'row',alignItems:'center',gap:10}}>
          <View style={{width:40,height:40,borderRadius:12,backgroundColor:'#E5F4FC',alignItems:'center',justifyContent:'center'}}>
            <I n={p.type==='Piscina'?'water-outline':'cube-outline'} color={blue}/>
          </View>
          <View style={{flex:1}}>
            <Text style={{fontWeight:'900',color:navy,fontSize:13}}>{p.name}</Text>
            <Text style={{fontSize:10,color:muted,marginTop:3}}>{p.type} • {p.address}</Text>
          </View>
          <Tag v={p.status}/>
          <I n="chevron-forward"/>
        </View>
      </Card>
    </TouchableOpacity>
  );

  const alertRow=(a)=>(
    <Card key={a.id}>
      <View style={{flexDirection:'row',gap:9}}>
        <I n={a.level==='Crítico'?'alert-circle':'warning'} color={a.level==='Crítico'?red:orange} size={22}/>
        <View style={{flex:1}}>
          <View style={{flexDirection:'row',justifyContent:'space-between',gap:8}}>
            <Text style={{fontSize:12,fontWeight:'900',color:navy,flex:1}}>{a.title}</Text>
            <Tag v={a.level}/>
          </View>
          <Text style={{fontSize:10,color:muted,marginTop:5,lineHeight:15}}>{a.desc}</Text>
          <TouchableOpacity onPress={()=>A(alerts.map(x=>x.id===a.id?{...x,done:!x.done}:x))} style={{alignSelf:'flex-end',marginTop:9}}>
            <Text style={{fontSize:10,color:blue,fontWeight:'800'}}>{a.done?'Reabrir alerta':'Marcar como resolvido'}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Card>
  );

  if(screen==='welcome') return (
    <SafeAreaView style={{flex:1,backgroundColor:'#075477',justifyContent:'center',alignItems:'center',padding:28}}>
      <StatusBar barStyle="light-content"/>
      <View style={{width:150,height:150,borderRadius:100,borderWidth:1,borderColor:'#8BDCF1',alignItems:'center',justifyContent:'center',marginBottom:22}}>
        <I n="water" size={70} color="#D9F7FF"/>
      </View>
      <Text style={{fontSize:30,fontWeight:'900',color:'white'}}>Aqua<Text style={{color:'#9DEAFF'}}>Monitor</Text></Text>
      <Text style={{color:'#D3F4FA',textAlign:'center',marginTop:10,lineHeight:20}}>Água segura, cuidado inteligente, tranquilidade todos os dias</Text>
      <View style={{position:'absolute',bottom:42,width:'100%',paddingHorizontal:30}}>
        <Button title="Começar" onPress={()=>go('login')}/>
        <Text style={{color:'#BDECF6',textAlign:'center',fontSize:10,marginTop:13}}>Monitoramento inteligente • v2.4</Text>
      </View>
    </SafeAreaView>
  );

  if(screen==='login') return (
    <SafeAreaView style={{flex:1,backgroundColor:bg,padding:22,justifyContent:'center'}}>
      <StatusBar barStyle="dark-content"/>
      <Text style={{fontSize:25,fontWeight:'900',color:blue}}>◉ AquaMonitor</Text>
      <Text style={{fontSize:24,fontWeight:'900',color:navy,marginTop:24}}>Bem-vindo de volta</Text>
      <Text style={{color:muted,fontSize:12,marginTop:6,marginBottom:22}}>Acompanhe a qualidade da água de todos os seus locais.</Text>
      <Input label="E-mail" placeholder="seu@email.com" value={email} onChangeText={E}/>
      <Input label="Senha" placeholder="••••••••" value={password} onChangeText={Pass} secure/>
      <TouchableOpacity onPress={()=>go('recover')}>
        <Text style={{color:blue,textAlign:'right',fontSize:11,fontWeight:'700',marginBottom:14}}>Esqueceu sua senha?</Text>
      </TouchableOpacity>
      <Button title="Entrar" icon="log-in-outline" onPress={()=>{
        if(!email||!password){note('Preencha e-mail e senha para continuar.');return;}
        R('user');open('home');
      }}/>
      <Text style={{textAlign:'center',color:muted,fontSize:10,marginVertical:12}}>ou continue com</Text>
      <Button title="Entrar com Google" outline icon="logo-google" onPress={()=>{R('user');open('home')}}/>
      <TouchableOpacity onPress={()=>go('signup')} style={{marginTop:60}}>
        <Text style={{textAlign:'center',color:muted,fontSize:11}}>Ainda não tem conta? <Text style={{color:blue,fontWeight:'900'}}>Cadastre-se</Text></Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={()=>{R('admin');go('admin')}}>
        <Text style={{textAlign:'center',color:muted,fontSize:10,marginTop:22}}>Acessar demonstração administrativa</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );

  if(screen==='signup') return (
    <SafeAreaView style={{flex:1,backgroundColor:bg}}>
      <ScrollView contentContainerStyle={{padding:22,paddingTop:50}}>
        <TouchableOpacity onPress={()=>go('login')}><I n="arrow-back" color={navy}/></TouchableOpacity>
        {header('Criar sua conta','Comece a monitorar em poucos minutos')}
        <Input label="Nome completo" placeholder="Como podemos chamar você?" value={fullName} onChangeText={N}/>
        <Input label="E-mail" placeholder="seu@email.com" value={email} onChangeText={E}/>
        <Input label="Telefone" placeholder="(00) 00000-0000"/>
        <Input label="Senha" placeholder="Mínimo de 8 caracteres" secure/>
        <Input label="Confirmar senha" placeholder="Repita a senha" secure/>
        <Button title="Criar conta" onPress={()=>{note('Conta criada!');open('home')}}/>
        <TouchableOpacity onPress={()=>go('login')}>
          <Text style={{textAlign:'center',color:muted,marginTop:25}}>Já possui conta? <Text style={{color:blue,fontWeight:'800'}}>Entrar</Text></Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );

  if(screen==='recover') return (
    <SafeAreaView style={{flex:1,backgroundColor:bg,padding:22,paddingTop:55}}>
      <TouchableOpacity onPress={()=>go('login')}><I n="arrow-back" color={navy}/></TouchableOpacity>
      {header('Recuperar senha')}
      <View style={{alignItems:'center',padding:25}}>
        <I n="lock-closed" size={55} color={blue}/>
        <Text style={{fontSize:18,fontWeight:'900',color:navy,marginTop:15}}>Redefina com segurança</Text>
        <Text style={{color:muted,textAlign:'center',fontSize:11,marginTop:6}}>Informe o e-mail cadastrado. Enviaremos um link válido por 30 minutos.</Text>
      </View>
      <Input label="E-mail" placeholder="seu@email.com" value={email} onChangeText={E}/>
      <Button title="Enviar link de recuperação" icon="send" onPress={()=>note('Se o e-mail estiver cadastrado, você receberá as instruções.')}/>
      <Text style={{fontSize:10,color:green,marginTop:15,textAlign:'center'}}>● O link de recuperação será enviado para seu e-mail.</Text>
    </SafeAreaView>
  );

  if(screen==='home') return shell(
    <>
      {header(`Olá, ${fullName.split(' ')[0]} 👋`,'Terça-feira, 24 de novembro')}
      <Card style={{backgroundColor:blue,borderColor:blue}}>
        <Text style={{color:'#D8F1FF',fontSize:10,fontWeight:'800'}}>QUALIDADE GERAL</Text>
        <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}>
          <View>
            <Text style={{fontSize:21,color:'white',fontWeight:'900'}}>Muito boa</Text>
            <Text style={{fontSize:10,color:'#D8F1FF'}}>A qualidade da água está estável</Text>
          </View>
          <View style={{borderWidth:4,borderColor:'#8DD6FF',borderRadius:50,padding:12}}>
            <Text style={{fontSize:19,color:'white',fontWeight:'900'}}>92%</Text>
          </View>
        </View>
      </Card>
      <View style={{flexDirection:'row',gap:8,marginBottom:15}}>
        <Card style={{flex:1,marginBottom:0}}>
          <Text style={{color:green,fontWeight:'900',fontSize:20}}>{places.filter(p=>p.status==='Adequado').length}</Text>
          <Text style={{fontSize:10,color:muted}}>locais adequados</Text>
        </Card>
        <Card style={{flex:1,marginBottom:0}}>
          <Text style={{color:orange,fontWeight:'900',fontSize:20}}>{alerts.filter(a=>!a.done).length}</Text>
          <Text style={{fontSize:10,color:muted}}>alertas ativos</Text>
        </Card>
      </View>
      {titleLine('Medição mais recente','Ver detalhes',()=>go('history'))}
      <View style={{flexDirection:'row'}}>
        <Metric label="pH" value={selected.ph} unit=""/>
        <Metric label="Cloro livre" value={selected.cl} unit="ppm"/>
      </View>
      <Card style={{marginTop:12}}>
        {titleLine('Últimos 7 dias','Ver gráficos',()=>go('graphs'))}
        <Chart/>
      </Card>
      <Button title="＋ Registrar nova medição" onPress={()=>{M({ph:selected.ph,cl:selected.cl,notes:''});go('newMeasurement')}}/>
    </>
  );

  if(screen==='places') return shell(
    <>
      {header('Meus Locais',`${places.length} locais monitorados`,<TouchableOpacity onPress={()=>go('addPlace')}><I n="add-circle" size={27} color={blue}/></TouchableOpacity>)}
      <Input placeholder="⌕  Buscar local..." value={search} onChangeText={Q}/>
      <View style={{flexDirection:'row',gap:7,marginBottom:12}}>
        {['Todos','Adequado','Atenção','Crítico'].map(x=>(
          <TouchableOpacity key={x} onPress={()=>F(x)} style={{backgroundColor:filter===x?blue:'white',padding:8,borderRadius:20}}>
            <Text style={{fontSize:10,color:filter===x?'white':navy,fontWeight:'700'}}>{x}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {visible.map(placeRow)}
    </>
  );

  if(screen==='addPlace') return shell(
    <>
      <TouchableOpacity onPress={()=>go('places')}><I n="arrow-back" color={navy}/></TouchableOpacity>
      {header('Cadastrar Local','Adicione um novo ponto de monitoramento')}
      <Input label="Nome do local" placeholder="Ex.: Piscina Residencial" value={placeForm.name} onChangeText={v=>PF({...placeForm,name:v})}/>
      <Text style={{fontSize:11,fontWeight:'800',color:navy,marginBottom:5}}>Tipo de ambiente</Text>
      <View style={{flexDirection:'row',gap:7,marginBottom:12}}>
        {['Piscina','Caixa','Cisterna','Outro'].map(t=>(
          <TouchableOpacity key={t} onPress={()=>PF({...placeForm,type:t})} style={{flex:1,padding:10,borderRadius:10,backgroundColor:placeForm.type===t?'#DDF1FC':'white',borderWidth:1,borderColor:placeForm.type===t?blue:line,alignItems:'center'}}>
            <Text style={{fontSize:10,color:navy,fontWeight:'800'}}>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <Input label="Capacidade aproximada" placeholder="25.000 litros" value={placeForm.capacity} onChangeText={v=>PF({...placeForm,capacity:v})} keyboardType="numeric"/>
      <Input label="Endereço ou referência" placeholder="Rua, número, bairro" value={placeForm.address} onChangeText={v=>PF({...placeForm,address:v})}/>
      <Input label="Observações" placeholder="Informações úteis sobre o local" multi/>
      <Button title="Continuar" icon="arrow-forward" onPress={addPlace}/>
    </>
  );

  if(screen==='placeDetail') return shell(
    <>
      <TouchableOpacity onPress={()=>open('places')}><I n="arrow-back" color={navy}/></TouchableOpacity>
      {header(selected.name,`${selected.type} • Jardim`)}
      <Card style={{backgroundColor:'#E5F8EF'}}>
        <Text style={{color:green,fontWeight:'900',fontSize:10}}>SITUAÇÃO ATUAL</Text>
        <Text style={{color:navy,fontWeight:'900',fontSize:16}}>Água em condições {selected.status==='Adequado'?'ideais':'de atenção'}</Text>
        <Tag v={selected.status}/>
      </Card>
      <View style={{flexDirection:'row'}}>
        <Metric label="pH" value={selected.ph} unit=""/>
        <Metric label="Cloro livre" value={selected.cl} unit="ppm"/>
      </View>
      <Card style={{marginTop:12}}>
        {titleLine('Evolução nos últimos 7 dias','Ver gráficos',()=>go('graphs'))}
        <Chart/>
      </Card>
      <Card>
        <Text style={{fontSize:11,color:muted}}>Localização</Text>
        <Text style={{fontWeight:'800',color:navy,marginTop:4}}>{selected.address}</Text>
        <Text style={{fontSize:11,color:muted,marginTop:10}}>Última medição</Text>
        <Text style={{fontWeight:'800',color:navy,marginTop:4}}>Hoje, 09:30 • por {fullName}</Text>
      </Card>
      <Button title="＋ Registrar nova medição" onPress={()=>{M({ph:selected.ph,cl:selected.cl,notes:''});go('newMeasurement')}}/>
    </>
  );

  if(screen==='newMeasurement') return shell(
    <>
      <TouchableOpacity onPress={()=>go('places')}><I n="arrow-back" color={navy}/></TouchableOpacity>
      {header('Nova Medição','Registre os parâmetros da água')}
      <Card style={{backgroundColor:'#E5F4FC'}}>
        <Text style={{color:blue,fontWeight:'900'}}>LOCAL SELECIONADO</Text>
        <Text style={{color:navy,fontWeight:'900',marginTop:4}}>{selected.name}</Text>
      </Card>
      {titleLine('Parâmetros medidos')}
      <View style={{flexDirection:'row'}}>
        <View style={{flex:1,marginRight:7}}><Input label="pH" value={measure.ph} onChangeText={v=>M({...measure,ph:v})} keyboardType="decimal-pad"/></View>
        <View style={{flex:1}}><Input label="Cloro livre (ppm)" value={measure.cl} onChangeText={v=>M({...measure,cl:v})} keyboardType="decimal-pad"/></View>
      </View>
      <View style={{flexDirection:'row'}}>
        <View style={{flex:1,marginRight:7}}><Input label="Data" value="24/11/2026"/></View>
        <View style={{flex:1}}><Input label="Horário" value="09:41"/></View>
      </View>
      <Input label="Responsável" value={fullName} onChangeText={v=>N(v)}/>
      <Input label="Observações" placeholder="Cor, odor, manutenção realizada..." value={measure.notes} onChangeText={v=>M({...measure,notes:v})} multi/>
      <Card style={{backgroundColor:'#FFF5DF'}}>
        <Text style={{color:orange,fontSize:11}}>ℹ Faça a leitura à sombra e aguarde o tempo indicado pelo kit.</Text>
      </Card>
      <Button title="✓ Salvar medição" onPress={saveMeasure}/>
    </>
  );

  if(screen==='history') return shell(
    <>
      {header('Histórico','Todas as medições registradas')}
      <Card><Text style={{color:blue,fontWeight:'800',fontSize:11}}>◉ Todos os locais</Text></Card>
      <View style={{flexDirection:'row',gap:7,marginBottom:12}}>
        {['7 dias','30 dias','3 meses','Personalizar'].map(x=>(
          <TouchableOpacity key={x} onPress={()=>F(x)} style={{padding:8,borderRadius:20,backgroundColor:filter===x?blue:'white'}}>
            <Text style={{fontSize:10,color:filter===x?'white':navy}}>{x}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <Card style={{backgroundColor:'#E5F4FC'}}><Text style={{fontSize:11,color:blue,fontWeight:'800'}}>18 medições encontradas</Text></Card>
      {places.map(p=>(
        <Card key={p.id}>
          <View style={{flexDirection:'row',justifyContent:'space-between'}}>
            <Text style={{fontWeight:'900',color:navy}}>{p.name}</Text>
            <Tag v={p.status}/>
          </View>
          <Text style={{fontSize:10,color:muted,marginTop:4}}>24 nov • 09:30</Text>
          <View style={{flexDirection:'row',marginTop:10}}>
            <Metric label="pH" value={p.ph} unit=""/>
            <Metric label="Cloro" value={p.cl} unit="ppm"/>
          </View>
        </Card>
      ))}
    </>
  );

  if(screen==='graphs') return shell(
    <>
      <TouchableOpacity onPress={()=>go('history')}><I n="arrow-back" color={navy}/></TouchableOpacity>
      {header('Gráficos','Evolução dos parâmetros')}
      <Card>
        <Text style={{fontWeight:'900',color:navy}}>{selected.name}</Text>
        <Text style={{fontSize:10,color:muted}}>Evolução do pH</Text>
        <Text style={{fontSize:20,color:blue,fontWeight:'900'}}>7,35</Text>
        <Chart h={130}/>
      </Card>
      <Card>
        <Text style={{fontWeight:'900',color:navy}}>Evolução do cloro</Text>
        <Text style={{fontSize:10,color:muted}}>Faixa ideal: 1,0–3,0 ppm</Text>
        <Text style={{fontSize:20,color:blue,fontWeight:'900'}}>1,72</Text>
        <Chart h={130}/>
      </Card>
    </>
  );

  if(screen==='alerts') return shell(
    <>
      {header('Alertas',`${alerts.filter(a=>!a.done).length} alertas exigem atenção`)}
      <View style={{flexDirection:'row',gap:7,marginBottom:13}}>
        {[
          ['Crítico',alerts.filter(a=>a.level==='Crítico'&&!a.done).length,red],
          ['Atenção',alerts.filter(a=>a.level==='Atenção'&&!a.done).length,orange],
          ['Resolvidos',alerts.filter(a=>a.done).length,green]
        ].map(([l,n,c])=>(
          <Card key={l} style={{flex:1,alignItems:'center',marginBottom:0}}>
            <Text style={{fontSize:20,fontWeight:'900',color:c}}>{n}</Text>
            <Text style={{fontSize:10,color:muted}}>{l}</Text>
          </Card>
        ))}
      </View>
      {alerts.map(alertRow)}
    </>
  );

  if(screen==='profile') return shell(
    <>
      {header('Perfil','Conta e preferências')}
      <Card style={{backgroundColor:blue,flexDirection:'row',alignItems:'center',gap:12}}>
        <View style={{backgroundColor:'white',borderRadius:50,padding:13}}>
          <Text style={{color:blue,fontWeight:'900'}}>MC</Text>
        </View>
        <View style={{flex:1}}>
          <Text style={{color:'white',fontWeight:'900',fontSize:14}}>{fullName}</Text>
          <Text style={{color:'#D5F0FF',fontSize:10}}>{email||'mariana@email.com'}</Text>
          <Text style={{color:'#D5F0FF',fontSize:9}}>PLANO {plan.toUpperCase()}</Text>
        </View>
        <TouchableOpacity onPress={()=>go('editProfile')}><I n="pencil" color="white"/></TouchableOpacity>
      </Card>

      <View style={{flexDirection:'row',gap:7}}>
        {[
          ['6','Locais'],
          ['148','Medições'],
          ['92%','Qualidade']
        ].map(([v,l])=>(
          <Card key={l} style={{flex:1,alignItems:'center'}}>
            <Text style={{fontSize:18,fontWeight:'900',color:navy}}>{v}</Text>
            <Text style={{fontSize:9,color:muted}}>{l}</Text>
          </Card>
        ))}
      </View>

      {[
        ['Dados pessoais','person-outline','editProfile'],
        ['Segurança','shield-checkmark-outline','security'],
        ['Plano e cobrança','card-outline','subscription'],
        ['Notificações','notifications-outline','notifications'],
        ['Aparência','contrast-outline','appearance'],
        ['Ajuda e suporte','help-circle-outline','support']
      ].map(([x,ic,destination])=>(
        <TouchableOpacity key={destination} onPress={()=>go(destination)}>
          <Card>
            <View style={{flexDirection:'row',alignItems:'center',gap:10}}>
              <I n={ic} color={blue}/>
              <Text style={{flex:1,color:navy,fontWeight:'800'}}>{x}</Text>
              <I n="chevron-forward"/>
            </View>
          </Card>
        </TouchableOpacity>
      ))}

      <Button title="Sair da conta" outline onPress={()=>go('login')}/>
      <Button title="Abrir mapa de locais" outline icon="map-outline" onPress={()=>go('map')}/>
      <Button title="Relatórios" outline icon="document-text-outline" onPress={()=>go('reports')}/>
      <Button title="Área administrativa" onPress={()=>{R('admin');go('admin')}}/>
    </>
  );

  if(screen==='editProfile') return shell(
    <>
      <TouchableOpacity onPress={()=>go('profile')}><I n="arrow-back"/></TouchableOpacity>
      {header('Dados pessoais')}
      <Input label="Nome completo" value={fullName} onChangeText={N}/>
      <Input label="E-mail" value={email} onChangeText={E}/>
      <Button title="Salvar alterações" onPress={()=>{note('Perfil atualizado.');go('profile')}}/>
    </>
  );

  // TELA: SEGURANÇA
  if(screen==='security') return shell(
    <>
      <TouchableOpacity onPress={()=>go('profile')}><I n="arrow-back" color={navy}/></TouchableOpacity>
      {header('Segurança','Gerencie sua senha de acesso')}
      <Card style={{backgroundColor:'#E5F4FC'}}>
        <View style={{flexDirection:'row',alignItems:'center',gap:10}}>
          <I n="shield-checkmark" size={28} color={blue}/>
          <View style={{flex:1}}>
            <Text style={{fontWeight:'900',color:navy}}>Proteção da conta</Text>
            <Text style={{fontSize:10,color:muted,marginTop:3}}>Use uma senha forte com pelo menos 8 caracteres.</Text>
          </View>
        </View>
      </Card>
      <Input label="Senha atual" placeholder="Digite sua senha atual" value={security.current} onChangeText={v=>setSecurity({...security,current:v})} secure/>
      <Input label="Nova senha" placeholder="Mínimo de 8 caracteres" value={security.next} onChangeText={v=>setSecurity({...security,next:v})} secure/>
      <Input label="Confirmar nova senha" placeholder="Repita a nova senha" value={security.confirm} onChangeText={v=>setSecurity({...security,confirm:v})} secure/>
      <Button title="Atualizar senha" icon="lock-closed-outline" onPress={saveSecurity}/>
      <Text style={{fontSize:10,color:muted,textAlign:'center',marginTop:12}}>Protótipo demonstrativo: a senha é mantida apenas no estado local do aplicativo.</Text>
    </>
  );

  // TELA: NOTIFICAÇÕES
  if(screen==='notifications') return shell(
    <>
      <TouchableOpacity onPress={()=>go('profile')}><I n="arrow-back" color={navy}/></TouchableOpacity>
      {header('Notificações','Escolha quais avisos deseja receber')}
      <Card>
        <View style={{flexDirection:'row',alignItems:'center'}}>
          <View style={{flex:1}}>
            <Text style={{fontWeight:'900',color:navy}}>Alertas de qualidade</Text>
            <Text style={{fontSize:10,color:muted,marginTop:4}}>Avisos quando os parâmetros estiverem fora da faixa.</Text>
          </View>
          <Switch value={notifications.alerts} onValueChange={v=>setNotifications({...notifications,alerts:v})} trackColor={{true:green}}/>
        </View>
      </Card>
      <Card>
        <View style={{flexDirection:'row',alignItems:'center'}}>
          <View style={{flex:1}}>
            <Text style={{fontWeight:'900',color:navy}}>Novas medições</Text>
            <Text style={{fontSize:10,color:muted,marginTop:4}}>Notificações quando uma medição for registrada.</Text>
          </View>
          <Switch value={notifications.measurements} onValueChange={v=>setNotifications({...notifications,measurements:v})} trackColor={{true:green}}/>
        </View>
      </Card>
      <Card>
        <View style={{flexDirection:'row',alignItems:'center'}}>
          <View style={{flex:1}}>
            <Text style={{fontWeight:'900',color:navy}}>Lembretes</Text>
            <Text style={{fontSize:10,color:muted,marginTop:4}}>Lembretes para realizar novas medições.</Text>
          </View>
          <Switch value={notifications.reminders} onValueChange={v=>setNotifications({...notifications,reminders:v})} trackColor={{true:green}}/>
        </View>
      </Card>
      <Card>
        <View style={{flexDirection:'row',alignItems:'center'}}>
          <View style={{flex:1}}>
            <Text style={{fontWeight:'900',color:navy}}>Avisos por e-mail</Text>
            <Text style={{fontSize:10,color:muted,marginTop:4}}>Receber comunicados no endereço cadastrado.</Text>
          </View>
          <Switch value={notifications.email} onValueChange={v=>setNotifications({...notifications,email:v})} trackColor={{true:green}}/>
        </View>
      </Card>
      <Button title="Salvar preferências" onPress={()=>note('Preferências de notificação salvas!')}/>
      <Text style={{fontSize:10,color:muted,textAlign:'center',marginTop:10}}>As opções são demonstrativas e ainda não enviam notificações reais.</Text>
    </>
  );

  // TELA: APARÊNCIA
  if(screen==='appearance') return shell(
    <>
      <TouchableOpacity onPress={()=>go('profile')}><I n="arrow-back" color={navy}/></TouchableOpacity>
      {header('Aparência','Personalize a visualização do aplicativo')}
      <Card>
        <View style={{flexDirection:'row',alignItems:'center',gap:10}}>
          <I n="moon-outline" size={25} color={blue}/>
          <View style={{flex:1}}>
            <Text style={{fontWeight:'900',color:navy}}>Modo escuro</Text>
            <Text style={{fontSize:10,color:muted,marginTop:4}}>Altere o fundo principal do aplicativo.</Text>
          </View>
          <Switch value={darkMode} onValueChange={setDarkMode} trackColor={{true:green}}/>
        </View>
      </Card>
      <Text style={{fontWeight:'900',color:navy,marginBottom:9}}>Pré-visualização</Text>
      <Card style={{backgroundColor:darkMode?'#102B3A':'#F1F7FB',borderColor:darkMode?'#315064':line}}>
        <Text style={{fontSize:17,fontWeight:'900',color:darkMode?'white':navy}}>AquaMonitor</Text>
        <Text style={{fontSize:11,color:darkMode?'#D1E2EC':muted,marginTop:5}}>Exemplo de visualização do aplicativo.</Text>
        <View style={{backgroundColor:blue,padding:12,borderRadius:10,marginTop:12}}>
          <Text style={{color:'white',fontWeight:'900'}}>Qualidade da água</Text>
          <Text style={{color:'#D8F1FF',fontSize:11}}>Muito boa • 92%</Text>
        </View>
      </Card>
      <Button title="Voltar ao perfil" outline onPress={()=>go('profile')}/>
      <Text style={{fontSize:10,color:muted,textAlign:'center',marginTop:10}}>O modo escuro altera o fundo geral e a barra de status. Alguns cartões mantêm suas cores originais.</Text>
    </>
  );

  // TELA: PLANO E COBRANÇA
  if(screen==='subscription') return shell(
    <>
      <TouchableOpacity onPress={()=>go('profile')}><I n="arrow-back" color={navy}/></TouchableOpacity>
      {header('Plano e cobrança','Consulte ou altere seu plano')}
      <Card style={{backgroundColor:blue,borderColor:blue}}>
        <Text style={{fontSize:10,color:'#D8F1FF',fontWeight:'900'}}>SEU PLANO ATUAL</Text>
        <Text style={{fontSize:23,color:'white',fontWeight:'900',marginTop:5}}>{plan}</Text>
        <Text style={{fontSize:10,color:'#D8F1FF',marginTop:5}}>Plano selecionado nesta demonstração</Text>
      </Card>
      {[
        {name:'Gratuito',price:'R$ 0',features:['Até 2 locais','Histórico básico','Alertas essenciais']},
        {name:'Profissional',price:'R$ 29,90/mês',features:['Até 10 locais','Relatórios e gráficos','Alertas avançados']},
        {name:'Empresarial',price:'Sob consulta',features:['Locais ilimitados','Gestão de equipes','Relatórios completos']}
      ].map(item=>(
        <Card key={item.name} style={{borderColor:plan===item.name?blue:line,borderWidth:plan===item.name?2:1}}>
          <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}>
            <Text style={{fontSize:16,fontWeight:'900',color:navy}}>{item.name}</Text>
            {plan===item.name&&<Tag v="Adequado"/>}
          </View>
          <Text style={{fontSize:18,fontWeight:'900',color:blue,marginTop:5}}>{item.price}</Text>
          {item.features.map(feature=>(
            <View key={feature} style={{flexDirection:'row',alignItems:'center',gap:7,marginTop:9}}>
              <I n="checkmark-circle" color={green} size={15}/>
              <Text style={{fontSize:11,color:muted}}>{feature}</Text>
            </View>
          ))}
          <Button title={plan===item.name?'Plano selecionado':'Selecionar plano'} outline={plan===item.name} onPress={()=>{setPlan(item.name);note('Plano atualizado no protótipo!')}}/>
        </Card>
      ))}
      <Text style={{fontSize:10,color:muted,textAlign:'center',marginTop:5}}>Esta é uma simulação. Não há cobrança, pagamento ou contratação real.</Text>
    </>
  );

  // TELA: AJUDA E SUPORTE
  if(screen==='support') return shell(
    <>
      <TouchableOpacity onPress={()=>go('profile')}><I n="arrow-back" color={navy}/></TouchableOpacity>
      {header('Ajuda e suporte','Estamos aqui para ajudar')}
      <Card style={{backgroundColor:'#E5F4FC'}}>
        <View style={{flexDirection:'row',alignItems:'center',gap:10}}>
          <I n="help-circle" size={28} color={blue}/>
          <View style={{flex:1}}>
            <Text style={{fontWeight:'900',color:navy}}>Central de ajuda</Text>
            <Text style={{fontSize:10,color:muted,marginTop:3}}>Confira algumas respostas rápidas.</Text>
          </View>
        </View>
      </Card>
      {[
        ['Como cadastrar um local?','Acesse a aba Locais e toque no botão de adicionar (+).'],
        ['Como registrar uma medição?','Abra um local e selecione Registrar nova medição.'],
        ['Como interpretar os alertas?','Acesse a aba Alertas para visualizar os avisos e recomendações.'],
        ['Como alterar minha senha?','Entre em Perfil e depois em Segurança.']
      ].map(([question,answer])=>(
        <Card key={question}>
          <Text style={{fontWeight:'900',color:navy}}>{question}</Text>
          <Text style={{fontSize:11,color:muted,marginTop:6,lineHeight:17}}>{answer}</Text>
        </Card>
      ))}
      {titleLine('Fale com o suporte')}
      <Input label="Assunto" placeholder="Ex.: Dúvida sobre medições" value={support.subject} onChangeText={v=>setSupport({...support,subject:v})}/>
      <Input label="Mensagem" placeholder="Descreva como podemos ajudar..." value={support.message} onChangeText={v=>setSupport({...support,message:v})} multi/>
      <Button title="Enviar solicitação" icon="send-outline" onPress={saveSupport}/>
      <Text style={{fontSize:10,color:muted,textAlign:'center',marginTop:10}}>O formulário registra uma confirmação apenas nesta demonstração; não envia mensagens para um servidor.</Text>
    </>
  );

  if(screen==='admin') return shell(
    <>
      <View style={{backgroundColor:'#082E48',padding:15,borderRadius:14,marginBottom:14}}>
        <Text style={{color:'#59C6F1',fontSize:9,fontWeight:'900'}}>AQUAMONITOR ADMIN</Text>
        <Text style={{color:'white',fontSize:23,fontWeight:'900'}}>Visão geral</Text>
        <Text style={{color:'#C2D8E5',fontSize:10}}>Operação em tempo real</Text>
      </View>
      <View style={{flexDirection:'row',flexWrap:'wrap',gap:8}}>
        {[
          ['1.248','Usuários ativos'],
          [`${places.length}`,'Locais monitorados'],
          ['46','Alertas ativos'],
          ['8.640','Medições hoje']
        ].map(([v,l])=>(
          <Card key={l} style={{width:'48%'}}>
            <Text style={{fontSize:22,fontWeight:'900',color:blue}}>{v}</Text>
            <Text style={{fontSize:10,color:muted}}>{l}</Text>
          </Card>
        ))}
      </View>
      <Card>
        {titleLine('Medições na plataforma','Últimos 7 dias',()=>go('graphs'))}
        <Chart h={130}/>
      </Card>
      {titleLine('Atenção necessária','Ver tudo',()=>go('adminAlerts'))}
      {alerts.filter(a=>!a.done).map(alertRow)}
    </>,
    true
  );

  if(screen==='users') return shell(
    <>
      {header('Usuários','1.248 contas cadastradas')}
      <Input placeholder="⌕ Buscar usuários..." value={search} onChangeText={Q}/>
      {['Mariana Costa','Rafael Lima','Ana Souza','João Pereira','Carla Barros','Lucas Martins'].filter(x=>x.toLowerCase().includes(search.toLowerCase())).map((x,i)=>(
        <Card key={x}>
          <View style={{flexDirection:'row',alignItems:'center',gap:10}}>
            <View style={{backgroundColor:'#E5F4FC',padding:10,borderRadius:30}}>
              <I n="person" color={blue}/>
            </View>
            <View style={{flex:1}}>
              <Text style={{fontWeight:'900',color:navy}}>{x}</Text>
              <Text style={{fontSize:10,color:muted}}>{x.toLowerCase().replace(' ','.')}@email.com</Text>
              <Text style={{fontSize:9,color:blue}}>Proprietário • {i+1} locais</Text>
            </View>
            <Tag v={i===2?'Atenção':'Adequado'}/>
          </View>
        </Card>
      ))}
    </>,
    true
  );

  if(screen==='adminPlaces') return shell(
    <>
      {header('Locais',`${places.length} locais monitorados`)}
      <Input placeholder="⌕ Nome, cidade ou usuário" value={search} onChangeText={Q}/>
      {places.filter(p=>p.name.toLowerCase().includes(search.toLowerCase())).map(placeRow)}
      <Button title="＋ Cadastrar local" onPress={()=>go('addPlace')}/>
    </>,
    true
  );

  if(screen==='adminAlerts') return shell(
    <>
      {header('Alertas','46 ocorrências em aberto')}
      {alerts.map(alertRow)}
    </>,
    true
  );

  if(screen==='parameters') return shell(
    <>
      {header('Parâmetros','Faixas globais de qualidade')}
      <Card>
        <View style={{flexDirection:'row',justifyContent:'space-between'}}>
          <Text style={{fontWeight:'900',color:navy}}>Potencial hidrogeniônico (pH)</Text>
          <Switch value={params.ph} onValueChange={v=>SP({...params,ph:v})} trackColor={{true:green}}/>
        </View>
        <View style={{flexDirection:'row',gap:8,marginTop:12}}>
          <View style={{flex:1}}><Input label="Mínimo" value={params.phMin} onChangeText={v=>SP({...params,phMin:v})}/></View>
          <View style={{flex:1}}><Input label="Máximo" value={params.phMax} onChangeText={v=>SP({...params,phMax:v})}/></View>
        </View>
      </Card>
      <Card>
        <View style={{flexDirection:'row',justifyContent:'space-between'}}>
          <Text style={{fontWeight:'900',color:navy}}>Cloro livre</Text>
          <Switch value={params.cl} onValueChange={v=>SP({...params,cl:v})} trackColor={{true:green}}/>
        </View>
        <View style={{flexDirection:'row',gap:8,marginTop:12}}>
          <View style={{flex:1}}><Input label="Mínimo (ppm)" value={params.clMin} onChangeText={v=>SP({...params,clMin:v})}/></View>
          <View style={{flex:1}}><Input label="Máximo (ppm)" value={params.clMax} onChangeText={v=>SP({...params,clMax:v})}/></View>
        </View>
      </Card>
      <Card>
        <View style={{flexDirection:'row',justifyContent:'space-between'}}>
          <Text style={{fontWeight:'900',color:navy}}>Alertas automáticos</Text>
          <Switch value={params.notify} onValueChange={v=>SP({...params,notify:v})} trackColor={{true:green}}/>
        </View>
      </Card>
      <Button title="Salvar parâmetros" onPress={()=>note('Parâmetros salvos com sucesso!')}/>
    </>,
    true
  );

  if(screen==='reports') return shell(
    <>
      {header('Relatórios','Gere análises prontas para compartilhar')}
      <Card style={{backgroundColor:blue}}>
        <Text style={{color:'white',fontWeight:'900',fontSize:17}}>Novo relatório</Text>
        <Text style={{color:'#D5F0FF',fontSize:10,marginTop:3}}>Consolide medições, alertas e recomendações</Text>
        <Input label="Nome do relatório" value={report} onChangeText={SR}/>
        <Button title="Gerar relatório em PDF" outline onPress={()=>note('Relatório gerado (protótipo).')}/>
      </Card>
      {titleLine('Relatórios anteriores','Ver todos',()=>note('Todos os relatórios exibidos'))}
      {['Resumo mensal - Setembro','Piscina Residencial','Conformidade dos locais','Histórico de alertas'].map(x=>(
        <Card key={x}>
          <View style={{flexDirection:'row',alignItems:'center',gap:10}}>
            <I n="document-text" color={red} size={22}/>
            <Text style={{flex:1,color:navy,fontWeight:'800'}}>{x}</Text>
            <TouchableOpacity onPress={()=>note('Prévia do relatório: '+x)}><I n="download" color={blue}/></TouchableOpacity>
          </View>
        </Card>
      ))}
    </>
  );

  return shell(
    <>
      {header('Mapa','Locais monitorados')}
      <Input placeholder="⌕ Buscar endereço ou local" value={search} onChangeText={Q}/>
      <Card style={{height:440,backgroundColor:'#E5F1E8',justifyContent:'center',alignItems:'center',overflow:'hidden'}}>
        <View style={{position:'absolute',width:'130%',height:1,backgroundColor:'#B9D8C6',transform:[{rotate:'25deg'}]}}/>
        <View style={{position:'absolute',width:'130%',height:1,backgroundColor:'#B9D8C6',transform:[{rotate:'-28deg'}]}}/>
        <View style={{position:'absolute',width:1,height:'130%',backgroundColor:'#B9D8C6',transform:[{rotate:'28deg'}]}}/>
        <View style={{position:'absolute',width:1,height:'130%',backgroundColor:'#B9D8C6',transform:[{rotate:'-28deg'}]}}/>
        {places.slice(0,4).map((p,i)=>(
          <TouchableOpacity key={p.id} onPress={()=>{Sel(p);go('placeDetail')}} style={{
            position:'absolute',
            top:[70,160,260,330][i],
            left:[45,190,85,210][i],
            backgroundColor:p.status==='Crítico'?red:green,
            borderRadius:30,
            padding:9,
            borderWidth:3,
            borderColor:'white'
          }}>
            <I n="water" color="white"/>
          </TouchableOpacity>
        ))}
        <Text style={{color:navy,fontWeight:'900',position:'absolute',bottom:14}}>Mapa ilustrativo • toque nos marcadores</Text>
      </Card>
      {places.map(placeRow)}
    </>
  );
}

import { GameIcon } from './GameIcon';
import { ZONE_LIST } from '../data/zones';

export default function CityMapScreen({onBack}: {onBack:()=>void}) {
  return (
    <div className="game-themed-screen" style={{position:'fixed',inset:0,overflow:'hidden',fontFamily:"'Segoe UI',sans-serif",background:'linear-gradient(160deg,#060e14,#0a1824,#06100c)'}}>
      <style>{`@keyframes mapPulse{0%,100%{opacity:0.6}50%{opacity:1}}`}</style>

      {/* Decorative background */}
      <div style={{position:'absolute',inset:0,pointerEvents:'none'}}>
        {Array.from({length:16}).map((_,i)=>(
          <div key={i} style={{
            position:'absolute',left:`${(i*13+3)%94}%`,top:`${(i*19+5)%88}%`,
            width:3,height:3,borderRadius:'50%',background:'#44ffaa22',
            boxShadow:'0 0 10px #44ffaa44',animation:`mapPulse ${2+i%3}s ease-in-out ${i*0.2}s infinite`,
          }}/>
        ))}
      </div>

      {/* Header */}
      <div style={{position:'relative',zIndex:2,padding:'14px 16px 0',display:'flex',alignItems:'center',gap:10}}>
        <button onClick={onBack} style={{padding:'7px 14px',borderRadius:9,border:'1px solid #ffffff33',background:'#0008',color:'#fff',fontSize:13,cursor:'pointer'}}>← Voltar</button>
        <div style={{flex:1,textAlign:'center'}}>
          <h1 style={{fontFamily:'Georgia,serif',fontSize:'clamp(18px,4.5vw,28px)',margin:0,background:'linear-gradient(90deg,#22ff88,#44aaff)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',fontWeight:900,letterSpacing:1}}><GameIcon name="map"/> MAPA DA CIDADE</h1>
          <div style={{color:'#22ff8888',fontSize:10,letterSpacing:2,textTransform:'uppercase',marginTop:2}}>Cidade Biofílica · Mundo Aberto</div>
        </div>
        <div style={{width:80}}/>
      </div>

      {/* Zone grid */}
      <div style={{position:'relative',zIndex:2,padding:'14px 12px',display:'flex',flexWrap:'wrap',gap:10,justifyContent:'center',overflowY:'auto',maxHeight:'calc(100vh - 82px)'}}>
        {ZONE_LIST.map((zone) => (
          <div key={zone.id} style={{
            width:'clamp(140px,26vw,185px)',
            borderRadius:14,overflow:'hidden',
            background:`linear-gradient(160deg,${zone.color}18,#06080e)`,
            border:`1.5px solid ${zone.color}55`,
            boxShadow:`0 4px 16px #0006`,
            transition:'transform 0.18s',cursor:'default',
          }}>
            {/* Zone art */}
            <div style={{
              height:90,
              background:`linear-gradient(160deg,${zone.tint},${zone.color}22)`,
              display:'flex',alignItems:'center',justifyContent:'center',
              position:'relative',fontSize:48,
            }}>
              <span style={{filter:`drop-shadow(0 0 12px ${zone.color})`}}><GameIcon name={zone.icon}/></span>
              <div style={{
                position:'absolute',bottom:6,left:8,right:8,
                background:'#000a',borderRadius:6,padding:'2px 6px',
                display:'flex',alignItems:'center',justifyContent:'space-between',
              }}>
                <span style={{fontSize:8,color:zone.color,fontWeight:700}}>Nv. {zone.lvl}+</span>
                <span style={{fontSize:7,color:'#888'}}>Explorar →</span>
              </div>
            </div>
            <div style={{padding:'8px 10px 12px'}}>
              <div style={{color:'#fff',fontWeight:900,fontSize:12,marginBottom:2}}>{zone.name}</div>
              <div style={{color:zone.color,fontSize:9,fontWeight:700,marginBottom:4}}>{zone.subtitle}</div>
              <div style={{color:'#888',fontSize:8,lineHeight:1.4}}>{zone.description}</div>
            </div>
          </div>
        ))}

        {/* Central map visual */}
        <div style={{
          width:'100%',maxWidth:400,
          borderRadius:16,overflow:'hidden',
          background:'linear-gradient(160deg,#0a1a24,#060e14)',
          border:'1px solid #22ff8833',
          padding:'16px',
          marginTop:4,
        }}>
          <div style={{textAlign:'center',marginBottom:12}}>
            <div style={{color:'#22ff88',fontSize:12,fontWeight:700,letterSpacing:2,textTransform:'uppercase'}}>Mapa Geral da Cidade</div>
          </div>
          <div style={{position:'relative',height:180,background:'#0a1a14',borderRadius:12,border:'1px solid #22ff8822',overflow:'hidden'}}>
            {/* Simplified map nodes */}
            {[
              {id:'centro',x:50,y:50,color:'#22ff88',label:'Centro'},
              {id:'tempo',x:20,y:25,color:'#44aaff',label:'Tempo'},
              {id:'vulcao',x:70,y:75,color:'#ff5522',label:'Vulcão'},
              {id:'espaco',x:78,y:22,color:'#33ccff',label:'Espaço'},
              {id:'espinhos',x:25,y:72,color:'#88dd33',label:'Espinhos'},
              {id:'arcano',x:18,y:50,color:'#cc44ff',label:'Arcano'},
              {id:'arena',x:50,y:50,color:'#ffcc33',label:'Arena'},
            ].map((node) => (
              <div key={node.id} style={{
                position:'absolute',
                left:`${node.x}%`,top:`${node.y}%`,
                transform:'translate(-50%,-50%)',
                display:'flex',flexDirection:'column',alignItems:'center',
                gap:2,
              }}>
                <div style={{
                  width:12,height:12,borderRadius:'50%',
                  background:node.color,
                  boxShadow:`0 0 8px ${node.color}`,
                  border:'1.5px solid #fff4',
                }}/>
                <div style={{fontSize:7,color:node.color,fontWeight:700,textShadow:'0 1px 2px #000',whiteSpace:'nowrap'}}>{node.label}</div>
              </div>
            ))}
            {/* Connection lines */}
            <svg style={{position:'absolute',inset:0,width:'100%',height:'100%'}} xmlns="http://www.w3.org/2000/svg">
              <line x1="50%" y1="50%" x2="20%" y2="25%" stroke="#22ff8833" strokeWidth="1"/>
              <line x1="50%" y1="50%" x2="70%" y2="75%" stroke="#22ff8833" strokeWidth="1"/>
              <line x1="50%" y1="50%" x2="78%" y2="22%" stroke="#22ff8833" strokeWidth="1"/>
              <line x1="50%" y1="50%" x2="25%" y2="72%" stroke="#22ff8833" strokeWidth="1"/>
              <line x1="50%" y1="50%" x2="18%" y2="50%" stroke="#22ff8833" strokeWidth="1"/>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

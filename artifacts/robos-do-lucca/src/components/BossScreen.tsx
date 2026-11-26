import { GameIcon } from './GameIcon';
import { BOSS_LIST } from '../data/bosses';
import imgRef from '../assets/IMG_4586_1780875254934.webp';

export default function BossScreen({onBack,regional=[]}: {onBack:()=>void; regional?:readonly number[]}) {
  return (
    <div className="game-themed-screen" style={{position:'fixed',inset:0,overflow:'hidden',fontFamily:"'Segoe UI',sans-serif",background:'linear-gradient(160deg,#06080e,#0c1424,#060812)'}}>
      <style>{`
        @keyframes bossGlow{0%,100%{box-shadow:0 0 18px var(--ac,#ff5522)66}50%{box-shadow:0 0 36px var(--ac,#ff5522)aa,0 0 60px var(--ac,#ff5522)33}}
        @keyframes bossFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
      `}</style>

      {/* Background pattern */}
      <div style={{position:'absolute',inset:0,pointerEvents:'none',overflow:'hidden'}}>
        {Array.from({length:20}).map((_,i)=>(
          <div key={i} style={{
            position:'absolute',
            left:`${(i*17+5)%95}%`,top:`${(i*23+8)%90}%`,
            width:2,height:2,borderRadius:'50%',
            background:'#ffffff22',boxShadow:'0 0 8px #ffffff44',
          }}/>
        ))}
      </div>

      {/* Header */}
      <div style={{position:'relative',zIndex:2,padding:'14px 16px 0',display:'flex',alignItems:'center',gap:10}}>
        <button onClick={onBack} style={{padding:'7px 14px',borderRadius:9,border:'1px solid #ffffff33',background:'#0008',color:'#fff',fontSize:13,cursor:'pointer'}}>← Voltar</button>
        <div style={{flex:1,textAlign:'center'}}>
          <h1 style={{fontFamily:'Georgia,serif',fontSize:'clamp(20px,5vw,30px)',margin:0,background:'linear-gradient(90deg,#ff5522,#ffcc33,#ff5522)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',fontWeight:900,letterSpacing:2}}><GameIcon name="swords"/> CHEFÕES</h1>
          <div style={{color:'#888',fontSize:11,marginTop:2}}>Derrote-os para subir de nível</div>
        </div>
        <div style={{width:80}}/>
      </div>

      {/* Boss cards grid */}
      <div style={{position:'relative',zIndex:2,padding:'14px 12px',display:'flex',flexWrap:'wrap',gap:12,justifyContent:'center',overflowY:'auto',maxHeight:'calc(100vh - 80px)'}}>
        {BOSS_LIST.map((boss, idx) => {
          const defeated = regional.includes(idx);
          const locked = idx===4 && ![0,1,2,3].every(id=>regional.includes(id));
          const current = !defeated && !locked;
          return (
            <div key={boss.id} style={{
              width: 'clamp(140px,28vw,190px)',
              borderRadius: 16,
              overflow: 'hidden',
              background: `linear-gradient(160deg,${boss.accentHex}18,#06080e)`,
              border: `2px solid ${current ? boss.accentHex : defeated ? boss.accentHex+'66' : '#ffffff15'}`,
              boxShadow: current ? `0 0 24px ${boss.accentHex}44` : '0 4px 16px #0006',
              opacity: locked ? 0.5 : 1,
              position: 'relative',
              animation: current ? 'bossFloat 3s ease-in-out infinite' : 'none',
            }}>
              {/* Boss icon art */}
              <div style={{
                height: 110,
                background: `linear-gradient(160deg,${boss.accentHex}22,#0a0814)`,
                display:'flex',alignItems:'center',justifyContent:'center',
                fontSize: 60,
                position:'relative',
              }}>
                <span style={{filter:`drop-shadow(0 0 16px ${boss.accentHex})`}}><GameIcon name={boss.icon}/></span>
                {locked && <div style={{position:'absolute',inset:0,background:'#000a',display:'flex',alignItems:'center',justifyContent:'center',fontSize:28}}><GameIcon name="lock"/></div>}
                {defeated && <div style={{position:'absolute',top:8,right:8,background:'#22ff8822',border:'1px solid #22ff88',borderRadius:20,padding:'2px 8px',fontSize:9,color:'#22ff88',fontWeight:700}}><GameIcon name="check"/> DERROTADO</div>}
                {current && <div style={{position:'absolute',top:8,right:8,background:`${boss.accentHex}22`,border:`1px solid ${boss.accentHex}`,borderRadius:20,padding:'2px 8px',fontSize:9,color:boss.accentHex,fontWeight:900}}><GameIcon name="swords"/> ATUAL</div>}
              </div>
              <div style={{padding:'10px 12px 14px'}}>
                <div style={{color:'#fff',fontWeight:900,fontSize:13,marginBottom:2}}>{boss.name}</div>
                <div style={{color:boss.accentHex,fontSize:11,fontWeight:700,marginBottom:6,textShadow:`0 0 8px ${boss.accentHex}`}}>{boss.subtitle}</div>
                <div style={{color:'#999',fontSize:9,lineHeight:1.4,marginBottom:6}}>{boss.description}</div>
                <div style={{display:'flex',alignItems:'center',gap:4}}>
                  <div style={{flex:1,height:3,background:'#111',borderRadius:3,overflow:'hidden'}}>
                    <div style={{width:`${Math.min(100,(boss.hp/2100)*100)}%`,height:'100%',background:`linear-gradient(90deg,${boss.accentHex}88,${boss.accentHex})`}}/>
                  </div>
                  <span style={{fontSize:9,color:'#666'}}>{boss.hp.toLocaleString()} HP</span>
                </div>
                <div style={{marginTop:6,fontSize:9,color:'#666'}}>
                  <span style={{color:'#ffcc3388'}}><GameIcon name="warning"/> Fraqueza: </span>{boss.weakness}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Reference note */}
      <div style={{position:'absolute',bottom:8,right:12,fontSize:8,color:'#333',zIndex:1}}>Ref: {imgRef && 'art disponível'}</div>
    </div>
  );
}

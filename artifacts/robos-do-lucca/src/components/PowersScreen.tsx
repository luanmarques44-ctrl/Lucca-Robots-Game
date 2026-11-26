import { GameIcon } from './GameIcon';
import { CHARACTER_DATA, MENU_CHAR_ORDER } from '../data/characters';

const SKILL_ROWS = [
  {label:'ATAQUE\nBÁSICO', key:0, icon:'fist'},
  {label:'HABILIDADE\nESPECIAL', key:1, icon:'sparkles'},
  {label:'ULTIMATE', key:2, icon:'impact'},
] as const;

export default function PowersScreen({onBack}: {onBack:()=>void}) {
  const chars = MENU_CHAR_ORDER.map(id => CHARACTER_DATA[id]);

  return (
    <div className="game-themed-screen" style={{position:'fixed',inset:0,overflow:'hidden',fontFamily:"'Segoe UI',sans-serif",background:'linear-gradient(160deg,#060814,#0a1028,#060a18)'}}>
      {/* Header */}
      <div style={{position:'relative',zIndex:2,padding:'12px 16px 0',display:'flex',alignItems:'center',gap:10}}>
        <button onClick={onBack} style={{padding:'7px 14px',borderRadius:9,border:'1px solid #ffffff33',background:'#0008',color:'#fff',fontSize:13,cursor:'pointer',flexShrink:0}}>← Voltar</button>
        <div style={{flex:1,textAlign:'center'}}>
          <h1 style={{fontFamily:'Georgia,serif',fontSize:'clamp(16px,4vw,26px)',margin:0,background:'linear-gradient(90deg,#cc44ff,#44aaff)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',fontWeight:900,letterSpacing:1}}><GameIcon name="bolt"/> PODERES & HABILIDADES</h1>
          <div style={{color:'#aa66ff88',fontSize:10,marginTop:2}}>Cada robô com seus poderes únicos</div>
        </div>
        <div style={{width:80,flexShrink:0}}/>
      </div>

      {/* Table container */}
      <div style={{position:'relative',zIndex:2,overflowX:'auto',overflowY:'auto',maxHeight:'calc(100vh - 70px)',padding:'12px'}}>
        <table style={{borderCollapse:'separate',borderSpacing:4,minWidth:'max-content',margin:'0 auto'}}>
          {/* Header row */}
          <thead>
            <tr>
              <th style={{width:90,minWidth:80,background:'transparent'}}/>
              {chars.map(ch => (
                <th key={ch.id} style={{
                  width:100,minWidth:90,
                  background:`linear-gradient(160deg,${ch.primaryColor}22,#0a0814)`,
                  border:`1.5px solid ${ch.accentColor}44`,
                  borderRadius:10,padding:'8px 6px',verticalAlign:'top',
                }}>
                  <div style={{
                    width:48,height:56,borderRadius:8,overflow:'hidden',
                    margin:'0 auto 4px',
                    border:`1.5px solid ${ch.accentColor}55`,
                    boxShadow:`0 0 12px ${ch.accentColor}44`,
                  }}>
                    <img src={ch.thumbnail} alt={ch.name} style={{width:'100%',height:'130%',objectFit:'cover',objectPosition:'top'}}/>
                  </div>
                  <div style={{color:'#fff',fontSize:9,fontWeight:900,textAlign:'center',lineHeight:1.2}}>{ch.name.toUpperCase()}</div>
                  <div style={{
                    color:ch.accentColor,fontSize:7,fontWeight:700,textAlign:'center',marginTop:2,
                    background:`${ch.accentColor}22`,borderRadius:4,padding:'1px 3px',
                  }}>{ch.rarityLabel}</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SKILL_ROWS.map(row => (
              <tr key={row.key}>
                {/* Row label */}
                <td style={{
                  background:'linear-gradient(160deg,#1a0a2a,#0a0814)',
                  border:'1px solid #aa66ff33',
                  borderRadius:10,padding:'10px 8px',
                  textAlign:'center',verticalAlign:'middle',
                }}>
                  <div style={{fontSize:20,marginBottom:4}}><GameIcon name={row.icon}/></div>
                  <div style={{fontSize:8,color:'#aa66ff',fontWeight:900,letterSpacing:1,whiteSpace:'pre-line',lineHeight:1.3}}>{row.label}</div>
                </td>
                {chars.map(ch => {
                  const skill = ch.skills[row.key];
                  return (
                    <td key={ch.id} style={{
                      background:`linear-gradient(160deg,${ch.primaryColor}11,#06080e)`,
                      border:`1px solid ${ch.accentColor}22`,
                      borderRadius:10,padding:'8px 6px',
                      textAlign:'center',verticalAlign:'middle',
                    }}>
                      <div style={{fontSize:22,marginBottom:4,filter:`drop-shadow(0 0 6px ${ch.accentColor})`}}><GameIcon name={skill.icon}/></div>
                      <div style={{color:ch.accentColor,fontSize:8,fontWeight:700,marginBottom:2}}>{skill.name}</div>
                      <div style={{color:'#888',fontSize:7,lineHeight:1.3}}>{skill.desc}</div>
                    </td>
                  );
                })}
              </tr>
            ))}
            {/* Victory / Defeat rows */}
            {([
              {label:'VITÓRIA\n(POSE)',icon:'trophy',color:'#ffcc33'},
              {label:'DERROTA\n(POSE)',icon:'defeat',color:'#ff4444'},
            ] as const).map(row => (
              <tr key={row.label}>
                <td style={{
                  background:'linear-gradient(160deg,#1a1200,#0a0a0a)',
                  border:`1px solid ${row.color}33`,
                  borderRadius:10,padding:'10px 8px',textAlign:'center',verticalAlign:'middle',
                }}>
                  <div style={{fontSize:20,marginBottom:4}}><GameIcon name={row.icon}/></div>
                  <div style={{fontSize:8,color:row.color,fontWeight:900,letterSpacing:1,whiteSpace:'pre-line',lineHeight:1.3}}>{row.label}</div>
                </td>
                {chars.map(ch => (
                  <td key={ch.id} style={{
                    background:`linear-gradient(160deg,${row.color}08,#06080e)`,
                    border:`1px solid ${row.color}22`,
                    borderRadius:10,padding:'8px 6px',textAlign:'center',verticalAlign:'middle',
                  }}>
                    <div style={{
                      width:44,height:50,borderRadius:7,overflow:'hidden',
                      margin:'0 auto',border:`1px solid ${ch.accentColor}33`,
                      boxShadow:`0 0 8px ${ch.accentColor}22`,
                    }}>
                      <img src={ch.thumbnail} alt={ch.name} style={{
                        width:'100%',height:'120%',objectFit:'cover',objectPosition:'top',
                        filter:`grayscale(${row.label.includes('DERROTA')?0.7:0}) brightness(${row.label.includes('DERROTA')?0.6:1.1})`,
                      }}/>
                    </div>
                    <div style={{color:'#666',fontSize:7,marginTop:3}}><GameIcon name={row.icon}/></div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
